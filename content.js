/*
Scrolling Extension By Bob Pan
Co-developing with Google Gemini

SVG Credits:
# Double up by bytedance
Source: https://www.svgrepo.com/svg/387410/double-up/
License: Apache — https://www.svgrepo.com/page/licensing/#Apache
Author/source link: https://github.com/bytedance/IconPark

# Arrow up by bytedance
Source: https://www.svgrepo.com/svg/386899/arrow-up/
License: Apache — https://www.svgrepo.com/page/licensing/#Apache
Author/source link: https://github.com/bytedance/IconPark

# Arrow down by bytedance
Source: https://www.svgrepo.com/svg/386891/arrow-down/
License: Apache — https://www.svgrepo.com/page/licensing/#Apache
Author/source link: https://github.com/bytedance/IconPark

# Double down by bytedance
Source: https://www.svgrepo.com/svg/387406/double-down/
License: Apache — https://www.svgrepo.com/page/licensing/#Apache
Author/source link: https://github.com/bytedance/IconPark

# Dots horizontal by Dazzle UI
Source: https://www.svgrepo.com/svg/532939/dots-horizontal/
License: CC Attribution — https://www.svgrepo.com/page/licensing/#CC%20Attribution
Author/source link: https://dazzleui.gumroad.com/l/dazzleiconsfree
*/

(() => {
    if (document.getElementById('floating-scroll-panel-host')) return;

    const DEFAULTS = {
        panelVisible: true,
        side: 'right',
        opacity: 0.78,
        btnSize: 36,
        scrollRatio: 80,
        smoothScroll: false,
        panelStyle: 'eink'
    };

    let currentConfig = { ...DEFAULTS };
    let scroll_parm = DEFAULTS.smoothScroll;
    let panelTopRatio = 0.5; // 記錄面板相對於可視螢幕高度的垂直比例（預設 50% 置中）

    // 建立 Shadow DOM
    const host = document.createElement('div');
    host.id = 'floating-scroll-panel-host';
    host.style.cssText = 'position: fixed; top: 50%; transform: translateY(-50%); z-index: 2147483647; touch-action: none; display: none';
    document.documentElement.appendChild(host);

    const shadow = host.attachShadow({ mode: 'open' });
    const style = document.createElement('style');
    const panel = document.createElement('div');
    panel.className = 'panel';
    panel.innerHTML = `
    <div class="drag-handle" title="Drag to Move"><svg xmlns="http://www.w3.org/2000/svg" class="hidden-symbol"><symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" id="svgrepo-532939">
    <path d="M18 12H18.01M12 12H12.01M6 12H6.01M13 12C13 12.5523 12.5523 13 12 13C11.4477 13 11 12.5523 11 12C11 11.4477 11.4477 11 12 11C12.5523 11 13 11.4477 13 12ZM19 12C19 12.5523 18.5523 13 18 13C17.4477 13 17 12.5523 17 12C17 11.4477 17.4477 11 18 11C18.5523 11 19 11.4477 19 12ZM7 12C7 12.5523 6.55228 13 6 13C5.44772 13 5 12.5523 5 12C5 11.4477 5.44772 11 6 11C6.55228 11 7 11.4477 7 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </symbol></svg>
    <svg aria-hidden="true"><use href="#svgrepo-532939" /></svg></div>

    <button class="btn" id="btn-top" title="To Top"><svg xmlns="http://www.w3.org/2000/svg" class="hidden-symbol"><symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" id="svgrepo-387410">
    <path d="M12 24L24 12L36 24" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M12 36L24 24L36 36" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </symbol></svg>
    <svg aria-hidden="true"><use href="#svgrepo-387410" /></svg></button>

    <button class="btn" id="btn-up" title="Scroll Up"><svg xmlns="http://www.w3.org/2000/svg" class="hidden-symbol"><symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" id="svgrepo-386899">
    <path d="M24 6L24 42" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M12 18L24 6L36 18" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </symbol></svg>
    <svg aria-hidden="true"><use href="#svgrepo-386899" /></svg></button>

    <button class="btn" id="btn-down" title="Scroll Down"><svg xmlns="http://www.w3.org/2000/svg" class="hidden-symbol"><symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" id="svgrepo-386891">
    <path d="M24 42L24 6" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M36 30L24 42L12 30" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </symbol></svg>
    <svg aria-hidden="true"><use href="#svgrepo-386891" /></svg></button>

    <button class="btn" id="btn-bottom" title="To Bottom"><svg xmlns="http://www.w3.org/2000/svg" class="hidden-symbol"><symbol xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" id="svgrepo-387406">
    <path d="M36 12L24 24L12 12" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M36 24L24 36L12 24" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </symbol></svg>
    <svg aria-hidden="true"><use href="#svgrepo-387406" /></svg></button>
  `;

    shadow.appendChild(style);
    shadow.appendChild(panel);

    function updateViewportPosition() {
        requestAnimationFrame(() => {
            const vv = window.visualViewport;
            if (!vv) return;

            const scale = vv.scale || 1;
            const invScale = 1 / scale; // 反向縮放，抵銷手機雙指放大

            // 計算面板貼在目前「眼睛看得到的螢幕」的座標
            const margin = 12 * invScale;
            const panelX = currentConfig.side === 'left'
                ? vv.offsetLeft + margin
                : vv.offsetLeft + vv.width - margin;

            const panelY = vv.offsetTop + vv.height * panelTopRatio;

            // 使用 transform 固定尺寸與對齊基準點
            host.style.left = `${panelX}px`;
            host.style.right = 'auto';
            host.style.top = `${panelY}px`;

            // 靠右時以右側中點為基準，靠左時以左側中點為基準
            const translateX = currentConfig.side === 'left' ? '0%' : '-100%';
            host.style.transformOrigin = currentConfig.side === 'left' ? 'left center' : 'right center';
            host.style.transform = `translate(${translateX}, -50%) scale(${invScale})`;
        });
    }

    // 綁定視窗變化與手機雙指縮放事件
    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', updateViewportPosition);
        window.visualViewport.addEventListener('scroll', updateViewportPosition);
    }
    window.addEventListener('scroll', updateViewportPosition, { passive: true });
    window.addEventListener('resize', updateViewportPosition);

    // 依據設定動態更新 CSS 與顯示狀態
    function applyConfig(cfg) {
        currentConfig = { ...currentConfig, ...cfg };

        // 1. 顯示 / 隱藏
        host.style.display = currentConfig.panelVisible ? 'block' : 'none';

        // 2. 左右停靠側邊
        if (currentConfig.side === 'left') {
            host.style.left = '12px';
            host.style.right = 'auto';
        } else {
            host.style.right = '12px';
            host.style.left = 'auto';
        }

        // 3. 動態寫入按鈕尺寸與透明度 CSS
        const size = currentConfig.btnSize;
        const button_opacity = currentConfig.opacity + 0.2 > 1.0 ? 1.0 : currentConfig.opacity + 0.2;

        // 4. 平滑捲動決定
        scroll_parm = currentConfig.smoothScroll ? 'smooth' : 'instant';

        if (currentConfig.panelStyle == 'eink') {
            // E-Ink
            style.textContent = `
            .panel {
                display: flex;
                flex-direction: column;
                gap: 6px;
                background: none;
                padding: 6px;
                border-radius: 24px;
                border: 2px dotted rgba(0, 0, 0, 1.0);
                user-select: none;
                -webkit-user-select: none;
            }
            .hidden-symbol {
                display: none !important;
            }
            .btn {
                width: ${size}px;
                height: ${size}px;
                border: 2px dotted rgba(0, 0, 0, 1.0);
                border-radius: 50%;
                background: none;
                color: rgba(128, 128, 128, ${currentConfig.opacity});
                font-size: ${Math.max(12, Math.round(size * 0.44))}px;
                line-height: 1;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: background 0.15s, transform 0.1s;
                touch-action: manipulation;
                padding: 0; /* 清除瀏覽器對 button 的預設內距，避免圖示偏移 */
                overflow: hidden;
            }
            .btn svg {
                    width: 60%;       /* 隨按鈕大小自動縮放，也可改為固定如 20px */
                    height: 60%;
                    display: block;   /* 消除 inline 元素的基線偏移 */
                    pointer-events: none; /* 確保所有點擊都精準落在 .btn 本身 */
                }
            .drag-handle svg {
                width: ${Math.round(size * 0.5)}px;
                height: auto;
                display: block;   /* 消除 inline 元素的基線偏移 */
                pointer-events: none; /* 確保所有點擊都精準落在 .btn 本身 */
            }
            .drag-handle {
                height: 14px;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: grab;
                color: rgba(128, 128, 128, ${currentConfig.opacity});
                font-size: 10px;
                letter-spacing: 2px;
            }
            .drag-handle:active { cursor: grabbing; }
        `;
        }
        else {
            // Normal
            style.textContent = `
            .panel {
                display: flex;
                flex-direction: column;
                gap: 6px;
                background: rgba(30, 30, 35, ${currentConfig.opacity});
                padding: 6px;
                border-radius: 24px;
                user-select: none;
                -webkit-user-select: none;
            }
            .hidden-symbol {
                display: none !important;
            }
            .btn {
                width: ${size}px;
                height: ${size}px;
                border: none;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.12);
                color: rgba(255, 255, 255, ${button_opacity});
                font-size: ${Math.max(12, Math.round(size * 0.44))}px;
                line-height: 1;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: background 0.15s, transform 0.1s;
                touch-action: manipulation;
                padding: 0; /* 清除瀏覽器對 button 的預設內距，避免圖示偏移 */
                overflow: hidden;
            }
            .btn:hover { background: rgba(255, 255, 255, 0.28); }
            .btn:active { transform: scale(0.92); background: rgba(255, 255, 255, 0.35); }
            .btn svg {
                    width: 60%;       /* 隨按鈕大小自動縮放，也可改為固定如 20px */
                    height: 60%;
                    display: block;   /* 消除 inline 元素的基線偏移 */
                    pointer-events: none; /* 確保所有點擊都精準落在 .btn 本身 */
                }
            .drag-handle svg {
                width: ${Math.round(size * 0.5)}px;
                height: auto;
                display: block;   /* 消除 inline 元素的基線偏移 */
                pointer-events: none; /* 確保所有點擊都精準落在 .btn 本身 */
            }      
            .drag-handle {
                height: 14px;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: grab;
                color: rgba(255, 255, 255, 0.5);
                font-size: 10px;
                letter-spacing: 2px;
            }
            .drag-handle:active { cursor: grabbing; }
            `;
        }
    }

    // 初次載入設定
    chrome.storage.local.get(DEFAULTS, (items) => {
        applyConfig(items);
        // 避免重載得到放大版的
        updateViewportPosition();
    });

    // 監聽設定頁或點擊圖示引起的變更（免重整即時生效）
    chrome.storage.onChanged.addListener((changes, areaName) => {
        if (areaName !== 'local') return;
        const updated = {};
        for (const key of Object.keys(changes)) {
            updated[key] = changes[key].newValue;
        }
        applyConfig(updated);
    });

    // 捲動邏輯
    function getScrollTarget() {
        const docScroller = document.scrollingElement || document.documentElement;
        if (docScroller.scrollHeight > window.innerHeight + 50) return window;

        const vv = window.visualViewport;
        const centerX = vv ? vv.width / 2 : window.innerWidth / 2;
        const centerY = vv ? vv.height / 2 : window.innerHeight / 2;
        const centerEl = document.elementFromPoint(centerX, centerY);
        let el = centerEl;
        while (el && el !== document.body && el !== document.documentElement) {
            const s = window.getComputedStyle(el);
            if ((s.overflowY === 'auto' || s.overflowY === 'scroll') && el.scrollHeight > el.clientHeight + 20) {
                return el;
            }
            el = el.parentElement;
        }
        return window;
    }

    function performScroll(direction) {
        const target = getScrollTarget();
        const isWindow = target === window;
        // 優先使用實際可視高度
        const vvHeight = window.visualViewport ? window.visualViewport.height : window.innerHeight;
        const viewportHeight = isWindow ? vvHeight : target.clientHeight;
        const scrollStep = Math.round(viewportHeight * (currentConfig.scrollRatio / 100));

        if (direction === 'up') {
            target.scrollBy({ top: -scrollStep, behavior: scroll_parm });
        } else if (direction === 'down') {
            target.scrollBy({ top: scrollStep, behavior: scroll_parm });
        } else if (direction === 'top') {
            target.scrollTo({ top: 0, behavior: scroll_parm });
        } else if (direction === 'bottom') {
            const maxScroll = isWindow
                ? (document.scrollingElement || document.documentElement).scrollHeight
                : target.scrollHeight;
            target.scrollTo({ top: maxScroll, behavior: scroll_parm });
        }
    }

    shadow.getElementById('btn-top').addEventListener('click', () => performScroll('top'));
    shadow.getElementById('btn-up').addEventListener('click', () => performScroll('up'));
    shadow.getElementById('btn-down').addEventListener('click', () => performScroll('down'));
    shadow.getElementById('btn-bottom').addEventListener('click', () => performScroll('bottom'));

    // 垂直拖曳邏輯
    const handle = panel.querySelector('.drag-handle');
    let isDragging = false;
    let startY = 0;
    let startRatio = 0.5;

    handle.addEventListener('pointerdown', (e) => {
        isDragging = true;
        startY = e.clientY;
        startRatio = panelTopRatio;
        handle.setPointerCapture(e.pointerId);
    });

    handle.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        const vvHeight = window.visualViewport ? window.visualViewport.height : window.innerHeight;
        const deltaRatio = (e.clientY - startY) / vvHeight;
        // 限制面板不超出上下邊緣
        panelTopRatio = Math.max(0.08, Math.min(0.92, startRatio + deltaRatio));
        updateViewportPosition();
    });

    handle.addEventListener('pointerup', (e) => {
        if (!isDragging) return;
        isDragging = false;
        handle.releasePointerCapture(e.pointerId);
    });

    // Uncomment for Debug
    // function debugViewportPosition(eventName) {
    //     const vv = window.visualViewport;

    //     console.log(`[${eventName}]`, {
    //         scrollY: window.scrollY,
    //         offsetTop: vv?.offsetTop,
    //         pageTop: vv?.pageTop,
    //         height: vv?.height,
    //         scale: vv?.scale
    //     });
    // }

    // window.addEventListener('scroll', () => {
    //     debugViewportPosition('window scroll');
    // });

    // if (window.visualViewport) {
    //     window.visualViewport.addEventListener('scroll', () => {
    //         debugViewportPosition('visualViewport scroll');
    //     });
    // }

})();