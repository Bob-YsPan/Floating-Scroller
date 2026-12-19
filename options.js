const DEFAULTS = {
    side: 'right',
    opacity: 0.78,
    btnSize: 36,
    scrollRatio: 80,
    smoothScroll: false,
    panelStyle: 'eink'
};

const sideEl = document.getElementById('side');
const opacityEl = document.getElementById('opacity');
const opacityValEl = document.getElementById('opacityVal');
const btnSizeEl = document.getElementById('btnSize');
const scrollRatioEl = document.getElementById('scrollRatio');
const statusEl = document.getElementById('status');
const smoothScrlEl = document.getElementById('smoothScroll');
const styleEl = document.getElementById('p_style');

opacityEl.addEventListener('input', () => {
    opacityValEl.textContent = opacityEl.value;
});

// 載入既有設定
chrome.storage.local.get(DEFAULTS, (items) => {
    sideEl.value = items.side;
    opacityEl.value = items.opacity;
    opacityValEl.textContent = items.opacity;
    btnSizeEl.value = items.btnSize;
    scrollRatioEl.value = items.scrollRatio;
    smoothScrlEl.checked = items.smoothScroll;
    styleEl.value = items.panelStyle;
});

// 儲存設定
document.getElementById('save').addEventListener('click', () => {
    const settings = {
        side: sideEl.value,
        opacity: parseFloat(opacityEl.value),
        btnSize: parseInt(btnSizeEl.value, 10) || 36,
        scrollRatio: parseInt(scrollRatioEl.value, 10) || 80,
        smoothScroll: smoothScrlEl.checked,
        panelStyle: styleEl.value
    };
    chrome.storage.local.set(settings, () => {
        statusEl.textContent = 'Saved and Applied!';
        setTimeout(() => { statusEl.textContent = ''; }, 1800);
    });
});