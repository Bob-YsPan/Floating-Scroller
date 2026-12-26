chrome.runtime.onStartup.addListener(async () => {
    // 讀取目前的顯示狀態（預設為 true）
    const data = await chrome.storage.local.get({ panelVisible: true });
    await iconUpdate(data.panelVisible);
});

chrome.action.onClicked.addListener(async (tab) => {
    if (!tab.id) return;

    // 讀取目前的顯示狀態（預設為 true）
    const data = await chrome.storage.local.get({ panelVisible: true });

    // 翻轉後設定新狀態
    const nextState = !data.panelVisible;
    await iconUpdate(nextState);

    // 儲存新狀態（所有分頁都會透過 onChanged 同步切換）
    await chrome.storage.local.set({ panelVisible: nextState });
});

async function iconUpdate(status = true)
{
    // 根據新狀態切換圖示（全域生效）
    const iconPaths = status
    ?   {
            16: "/icons/icon_on_16.png",
            32: "/icons/icon_on_32.png",
            128: "/icons/icon_on_128.png"
        }
    :   {
            16: "/icons/icon_off_16.png",
            32: "/icons/icon_off_32.png",
            128: "/icons/icon_off_128.png"
        };

    // 切換新 Icon
    await chrome.action.setIcon({ path: iconPaths });
}