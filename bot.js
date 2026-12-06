(function () {
    const SERVER_URL = "https://candle-size-auto-bot.onrender.com";
    const SCAN_DURATION_MS = 3500;
    const RESULT_SHOW_MS = 5000;

    for (const id of [
        'ra-live-bot-style',
        'ra-live-bot-btn-wrap',
        'ra-full-blur-layer',
        'ra-four-corner-aura',
        'ra-laser-beam-line',
        'ra-side-laser-left',
        'ra-side-laser-right',
        'ra-arrow-signal-popup',
        'ra-scan-brand'
    ]) {
        const old = document.getElementById(id);
        if (old) old.remove();
    }

    const d = document;
    const style = d.createElement('style');
    style.id = 'ra-live-bot-style';
    style.textContent = `
        @keyframes raSpinCW { to { transform: rotate(360deg); } }
        @keyframes raSpinCCW { to { transform: rotate(-360deg); } }

        @keyframes raOrbHighGlow {
            0% {
                box-shadow: 0 0 18px #00ffaa, 0 0 36px rgba(0, 240, 255, 0.9), 0 0 56px rgba(192, 57, 255, 0.55);
                border-color: #00ffaa;
            }
            33% {
                box-shadow: 0 0 22px #00f0ff, 0 0 42px rgba(192, 57, 255, 0.95), 0 0 64px rgba(255, 208, 0, 0.6);
                border-color: #c039ff;
            }
            66% {
                box-shadow: 0 0 22px #ff2468, 0 0 42px rgba(255, 208, 0, 0.9), 0 0 64px rgba(0, 255, 170, 0.6);
                border-color: #ffd000;
            }
            100% {
                box-shadow: 0 0 18px #00ffaa, 0 0 36px rgba(0, 240, 255, 0.9), 0 0 56px rgba(192, 57, 255, 0.55);
                border-color: #00ffaa;
            }
        }

        @keyframes raLaserSweep {
            0% { top: 0%; filter: hue-rotate(0deg) saturate(1.4); }
            25% { filter: hue-rotate(90deg) saturate(1.6); }
            50% { top: calc(100% - 9px); filter: hue-rotate(180deg) saturate(1.5); }
            75% { filter: hue-rotate(270deg) saturate(1.6); }
            100% { top: 0%; filter: hue-rotate(360deg) saturate(1.4); }
        }

        @keyframes raArrowFloatUp {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-6px); }
        }
        @keyframes raArrowFloatDown {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(6px); }
        }

        @keyframes raBrandPulse {
            0%,100% { opacity:.86; transform:translate(-50%,-50%) scale(.985); }
            50% { opacity:1; transform:translate(-50%,-50%) scale(1.015); }
        }
        @keyframes raBrandSpin { to { transform:rotate(360deg); } }
        @keyframes raBrandScan {
            0% { top:5%; opacity:0; } 12% { opacity:1; }
            88% { opacity:1; } 100% { top:95%; opacity:0; }
        }
        @keyframes raBrandSweep { 0% { transform:translateX(-150%); } 100% { transform:translateX(250%); } }
        @keyframes raBrandGlitch {
            0%,92%,100% { text-shadow:0 0 8px #00eaff,2px 0 #00ffaa,-2px 0 #c039ff; }
            94% { text-shadow:-4px 0 #00eaff,4px 0 #ff2468; }
            96% { text-shadow:4px 0 #00ffaa,-3px 0 #c039ff; }
        }
        #ra-scan-brand {
            position:fixed; left:50%; top:43%; z-index:2147483643;
            pointer-events:none; opacity:0; visibility:hidden;
            transform:translate(-50%,-50%) scale(.96); text-align:center;
            color:#fff; font-family:'Segoe UI',Tahoma,sans-serif;
            transition:opacity .28s ease,visibility .28s ease;
            white-space:nowrap; width:min(88vw,360px);
        }
        #ra-scan-brand.ra-brand-active {
            opacity:1; visibility:visible; animation:raBrandPulse 1.6s ease-in-out infinite;
        }
        #ra-scan-brand .ra-brand-frame {
            position:relative; width:116px; height:116px; margin:0 auto 16px;
            border-radius:50%; display:grid; place-items:center;
            background:rgba(2,12,24,.92);
            box-shadow:0 0 18px #00eaff,0 0 42px rgba(0,255,170,.55),inset 0 0 18px rgba(0,240,255,.28);
        }
        #ra-scan-brand .ra-brand-frame:before,#ra-scan-brand .ra-brand-frame:after {
            content:''; position:absolute; inset:-9px; border-radius:50%;
            border:2px solid transparent; border-top-color:#00f0ff;
            border-bottom-color:#00ffaa; animation:raBrandSpin 2.2s linear infinite;
        }
        #ra-scan-brand .ra-brand-frame:after {
            inset:-16px; border-top-color:#c039ff; border-bottom-color:#ffd000;
            animation-direction:reverse; animation-duration:3.1s;
        }
        #ra-scan-brand .ra-brand-photo {
            width:94px; height:94px; object-fit:cover; object-position:center 28%;
            border-radius:50%; border:2px solid #bafcff; box-shadow:0 0 14px rgba(0,240,255,.8);
        }
        #ra-scan-brand .ra-brand-scanline {
            position:absolute; left:5px; right:5px; height:2px; background:#8ffff4;
            box-shadow:0 0 12px 4px #00eaff; animation:raBrandScan 1.35s ease-in-out infinite;
        }
        #ra-scan-brand .ra-brand-name {
            display:block; font-size:clamp(24px,7vw,34px); line-height:1.1;
            font-weight:950; letter-spacing:3px; color:#eaffff;
            animation:raBrandGlitch 3s steps(1) infinite;
        }
        #ra-scan-brand .ra-brand-sub {
            display:inline-block; position:relative; overflow:hidden; margin-top:10px;
            padding:6px 15px; border:1px solid rgba(0,240,255,.65); border-radius:999px;
            background:rgba(3,12,25,.9); color:#9fffee; font-size:9px;
            font-weight:800; letter-spacing:2.2px; box-shadow:0 0 15px rgba(0,240,255,.22);
        }
        #ra-scan-brand .ra-brand-sub:after {
            content:''; position:absolute; top:0; left:0; width:35%; height:100%;
            background:linear-gradient(90deg,transparent,rgba(255,255,255,.7),transparent);
            animation:raBrandSweep 1.3s linear infinite;
        }

    `;
    d.head.appendChild(style);

    const blurLayer = d.createElement('div');
    blurLayer.id = 'ra-full-blur-layer';
    d.body.appendChild(blurLayer);

    const laserLine = d.createElement('div');
    laserLine.id = 'ra-laser-beam-line';
    d.body.appendChild(laserLine);

    const scanBrand = d.createElement('div');
    scanBrand.id = 'ra-scan-brand';
    scanBrand.innerHTML = `
        <div class="ra-brand-frame">
            <img class="ra-brand-photo" src="data:image/jpeg;base64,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" alt="ARAFAT FX logo">
            <span class="ra-brand-scanline"></span>
        </div>
        <span class="ra-brand-name">ARAFAT FX</span>
        <span class="ra-brand-sub">CYBER AI SCANNING</span>
    `;
    d.body.appendChild(scanBrand);

    const arrowPopup = d.createElement('div');
    arrowPopup.id = 'ra-arrow-signal-popup';
    d.body.appendChild(arrowPopup);

    const btnWrap = d.createElement('div');
    btnWrap.id = 'ra-live-bot-btn-wrap';
    btnWrap.innerHTML = `
        <button id="ra-live-bot-btn" type="button" aria-label="Scan Market">
            <i class="ra-ring-1"></i>
            <i class="ra-ring-2"></i>
            <i class="ra-ring-3"></i>
            <span>ARAFAT<br>FX</span>
        </button>
    `;
    d.body.appendChild(btnWrap);

    function getViewportBounds() {
        const vv = window.visualViewport;
        const w = vv ? vv.width : window.innerWidth;
        const h = vv ? vv.height : window.innerHeight;
        const ox = vv ? vv.offsetLeft : 0;
        const oy = vv ? vv.offsetTop : 0;
        return { w, h, ox, oy };
    }

    function placeButtonAccurate() {
        const b = getViewportBounds();
        const pad = 12;
        const bw = btnWrap.offsetWidth || 78;
        const bh = btnWrap.offsetHeight || 78;
        const defaultX = b.ox + Math.max(pad, Math.min(b.w - bw - pad, b.w * 0.72));
        const defaultY = b.oy + Math.max(pad, Math.min(b.h - bh - pad, b.h * 0.62));
        btnWrap.style.left = `${defaultX}px`;
        btnWrap.style.top = `${defaultY}px`;
    }

    function clampButtonToScreen() {
        const b = getViewportBounds();
        const pad = 6;
        const bw = btnWrap.offsetWidth || 78;
        const bh = btnWrap.offsetHeight || 78;
        const curLeft = parseFloat(btnWrap.style.left);
        const curTop = parseFloat(btnWrap.style.top);
        if (!Number.isNaN(curLeft) && !Number.isNaN(curTop)) {
            const nx = Math.max(b.ox + pad, Math.min(b.ox + b.w - bw - pad, curLeft));
            const ny = Math.max(b.oy + pad, Math.min(b.oy + b.h - bh - pad, curTop));
            btnWrap.style.left = `${nx}px`;
            btnWrap.style.top = `${ny}px`;
        }
    }

    function centerPopupAccurate() {
        const b = getViewportBounds();
        arrowPopup.style.left = `${b.ox + b.w / 2}px`;
        arrowPopup.style.top = `${b.oy + b.h / 2}px`;
    }

    placeButtonAccurate();
    centerPopupAccurate();
    window.addEventListener('resize', () => {
        clampButtonToScreen();
        centerPopupAccurate();
    }, { passive: true });
    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', () => {
            clampButtonToScreen();
            centerPopupAccurate();
        }, { passive: true });
    }

    const botBtn = d.getElementById('ra-live-bot-btn');
    let dragState = null;
    let moved = false;
    let busy = false;
    let scanTimer = null;
    let fadeTimer = null;
    let hideTimer = null;

    fetch(`${SERVER_URL}/ping`, { cache: 'no-store' }).catch(() => {});

    botBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        const rect = btnWrap.getBoundingClientRect();
        dragState = {
            ox: e.clientX - rect.left,
            oy: e.clientY - rect.top,
            sx: e.clientX,
            sy: e.clientY
        };
        moved = false;
    });

    window.addEventListener('pointermove', (e) => {
        if (!dragState) return;
        if (Math.hypot(e.clientX - dragState.sx, e.clientY - dragState.sy) > 6) {
            moved = true;
        }
        if (moved) {
            const b = getViewportBounds();
            const pad = 6;
            const nx = Math.max(b.ox + pad, Math.min(b.ox + b.w - btnWrap.offsetWidth - pad, e.clientX - dragState.ox));
            const ny = Math.max(b.oy + pad, Math.min(b.oy + b.h - btnWrap.offsetHeight - pad, e.clientY - dragState.oy));
            btnWrap.style.left = `${nx}px`;
            btnWrap.style.top = `${ny}px`;
        }
    }, { passive: true });

    window.addEventListener('pointerup', () => {
        if (!dragState) return;
        const wasTap = !moved;
        dragState = null;
        if (wasTap) {
            startFullScreenScan();
        }
    });

    function detectAssetAndPayout() {
        let asset = "EUR/USD";
        let payout = 85;
        try {
            const candidates = [];
            const els = d.querySelectorAll(
                '[class*="asset"],[class*="pair"],[class*="symbol"],[class*="market"],[class*="instrument"],[class*="chart"],header button,header span,header div,nav button,nav span'
            );
            for (const el of els) {
                if (btnWrap.contains(el) || arrowPopup.contains(el)) continue;
                const txt = (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim();
                if (!txt || txt.length > 36) continue;

                const fx = txt.match(/\b([A-Z]{2,6}\s*\/\s*[A-Z]{2,6}(?:\s*\(\s*OTC\s*\)|\s+OTC)?)\b/i);
                if (fx) {
                    candidates.push(fx[1].replace(/\s+/g, '').replace(/OTC/i, ' OTC').trim());
                    continue;
                }
                const cr = txt.match(/\b((?:BTC|ETH|SOL|XRP|LTC|ADA|DOGE|BNB|AVAX|DOT|LINK|TON|TRX|SUI|PEPE)(?:USDT|USD)?(?:\s*\(\s*OTC\s*\)|\s+OTC)?)\b/i);
                if (cr) {
                    candidates.push(cr[1].replace(/\s+/g, '').replace(/OTC/i, ' OTC').trim());
                    continue;
                }
                const cm = txt.match(/\b((?:XAU|GOLD|XAG|SILVER|USCRUDE|USOIL|WTI)(?:\/?USD)?(?:\s*\(\s*OTC\s*\)|\s+OTC)?)\b/i);
                if (cm) {
                    candidates.push(cm[1].replace(/\s+/g, '').replace(/OTC/i, ' OTC').trim());
                }
            }
            if (candidates.length > 0) {
                asset = candidates[0];
            }
            const m = (d.body ? d.body.innerText : '').match(/(8\d|9\d)\s*%/);
            if (m) payout = parseFloat(m[1]);
        } catch (_) {}
        return { asset, payout };
    }

    async function requestRealTradeSignal() {
        const snap = detectAssetAndPayout();
        try {
            const controller = new AbortController();
            const tid = setTimeout(() => controller.abort(), 3200);
            const url = `${SERVER_URL}/signal?mode=1m&asset=${encodeURIComponent(snap.asset)}&payout=${encodeURIComponent(snap.payout)}&t=${Date.now()}`;
            const resp = await fetch(url, { cache: 'no-store', signal: controller.signal });
            clearTimeout(tid);
            if (resp.ok) {
                const data = await resp.json();
                if (data.status === 'ACTIVE') {
                    const sig = String(data.signal || data.direction || '').toUpperCase();
                    if (sig === 'CALL' || sig === 'UP') return 'UP';
                    if (sig === 'PUT' || sig === 'DOWN') return 'DOWN';
                }
            }
        } catch (_) {}
        return null;
    }

    function renderSlimSharpArrow(direction) {
        centerPopupAccurate();
        if (!direction) {
            arrowPopup.innerHTML = `
                <div class="ra-arrow-tag" style="color:#ffd000;border-color:#ffd00088;box-shadow:0 0 16px #ffd00055;">NO LIVE DATA</div>
            `;
            arrowPopup.classList.add('ra-show');
            return;
        }

        const isUp = direction === 'UP';
        const gradId = isUp ? 'raUpGrad' : 'raDownGrad';
        const tagColor = isUp ? '#00ff88' : '#ff2457';
        const animClass = isUp ? 'ra-arrow-up-anim' : 'ra-arrow-down-anim';

        if (isUp) {
            arrowPopup.innerHTML = `
                <svg class="ra-sharp-arrow-svg ${animClass}" viewBox="0 0 58 118">
                    <defs>
                        <linearGradient id="${gradId}" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stop-color="#00ffaa" />
                            <stop offset="55%" stop-color="#00e676" />
                            <stop offset="100%" stop-color="#00b0ff" />
                        </linearGradient>
                    </defs>
                    <polygon points="29,3 54,36 37,36 37,115 21,115 21,36 4,36" fill="url(#${gradId})" />
                </svg>
                <div class="ra-arrow-tag" style="color:${tagColor};border-color:${tagColor}99;box-shadow:0 0 18px ${tagColor}55;">UP</div>
            `;
        } else {
            arrowPopup.innerHTML = `
                <div class="ra-arrow-tag" style="color:${tagColor};border-color:${tagColor}99;box-shadow:0 0 18px ${tagColor}55;">DOWN</div>
                <svg class="ra-sharp-arrow-svg ${animClass}" viewBox="0 0 58 118">
                    <defs>
                        <linearGradient id="${gradId}" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stop-color="#ff5252" />
                            <stop offset="55%" stop-color="#ff1744" />
                            <stop offset="100%" stop-color="#c039ff" />
                        </linearGradient>
                    </defs>
                    <polygon points="21,3 37,3 37,82 54,82 29,115 4,82 21,82" fill="url(#${gradId})" />
                </svg>
            `;
        }
        arrowPopup.classList.add('ra-show');
    }

    function stopScanningVisuals() {
        laserLine.style.display = 'none';
        blurLayer.classList.remove('ra-active');
        scanBrand.classList.remove('ra-brand-active');
    }

    function smoothCloseAll() {
        clearTimeout(scanTimer);
        clearTimeout(fadeTimer);
        clearTimeout(hideTimer);
        stopScanningVisuals();
        arrowPopup.classList.remove('ra-show');

        hideTimer = setTimeout(() => {
            arrowPopup.innerHTML = '';
            busy = false;
        }, 350);
    }

    function startFullScreenScan() {
        if (busy) return;
        clearTimeout(scanTimer);
        clearTimeout(fadeTimer);
        clearTimeout(hideTimer);
        arrowPopup.classList.remove('ra-show');
        arrowPopup.innerHTML = '';
        busy = true;

        centerPopupAccurate();
        blurLayer.classList.add('ra-active');
        laserLine.style.display = 'block';
        scanBrand.classList.add('ra-brand-active');

        const signalPromise = requestRealTradeSignal();

        scanTimer = setTimeout(async () => {
            const dir = await signalPromise;
            stopScanningVisuals();
            renderSlimSharpArrow(dir);

            fadeTimer = setTimeout(() => {
                smoothCloseAll();
            }, RESULT_SHOW_MS);
        }, SCAN_DURATION_MS);
    }
})();
