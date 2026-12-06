
const http = require("http");

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.TWELVE_DATA_API_KEY;

const send = (res, status, data) => {
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*"
  });
  res.end(JSON.stringify(data));
};

function ema(values, period) {
  const k = 2 / (period + 1);
  let result = values[0];

  for (let i = 1; i < values.length; i++) {
    result = values[i] * k + result * (1 - k);
  }
  return result;
}

function rsi(values, period = 14) {
  let gain = 0, loss = 0;

  for (let i = 1; i <= period; i++) {
    const diff = values[i - 1] - values[i];
    if (diff > 0) gain += diff;
    else loss -= diff;
  }

  if (loss === 0) return 100;

  const rs = gain / loss;
  return 100 - 100 / (1 + rs);
}

async function getSignal(asset) {
  if (!API_KEY) throw new Error("API key missing");

  const url = new URL("https://api.twelvedata.com/time_series");
  url.searchParams.set("symbol", asset);
  url.searchParams.set("interval", "1min");
  url.searchParams.set("outputsize", "50");
  url.searchParams.set("apikey", API_KEY);

  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok || !data.values) {
    throw new Error(data.message || "Market data unavailable");
  }

  const candles = data.values;
  if (candles.length < 30) throw new Error("Not enough candles");

  const closes = candles
    .map(c => Number(c.close))
    .filter(Number.isFinite);

  if (closes.length < 30) throw new Error("Invalid candle data");

  const fastEMA = ema(closes.slice(0, 30).reverse(), 9);
  const slowEMA = ema(closes.slice(0, 30).reverse(), 21);
  const currentRSI = rsi(closes.slice(0, 15));

  let signal = null;

  if (fastEMA > slowEMA && currentRSI >= 50 && currentRSI <= 68) {
    signal = "CALL";
  } else if (
    fastEMA < slowEMA &&
    currentRSI <= 50 &&
    currentRSI >= 32
  ) {
    signal = "PUT";
  }

  return {
    status: signal ? "ACTIVE" : "INACTIVE",
    signal,
    asset,
    timeframe: "1m",
    indicators: {
      ema9: fastEMA,
      ema21: slowEMA,
      rsi14: currentRSI
    },
    source: "Twelve Data",
    timestamp: new Date().toISOString()
  };
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS"
    });
    return res.end();
  }

  if (url.pathname === "/ping") {
    return send(res, 200, { status: "ONLINE" });
  }

  if (url.pathname === "/signal") {
    try {
      const asset = url.searchParams.get("asset") || "EUR/USD";
      const result = await getSignal(asset);
      return send(res, 200, result);
    } catch (error) {
      return send(res, 503, {
        status: "INACTIVE",
        signal: null,
        message: error.message
      });
    }
  }

  send(res, 404, { error: "Not found" });
});

server.listen(PORT, () => {
  console.log(`ARAFAT FX server running on port ${PORT}`);
});
