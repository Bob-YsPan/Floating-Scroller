chrome.action.onClicked.addListener(async (tab) => {
    if (!tab.id) return;

    // 讀取目前的顯示狀態（預設為 true）
    const data = await chrome.storage.local.get({ panelVisible: true });
    const nextState = !data.panelVisible;

    // 儲存新狀態（所有分頁都會透過 onChanged 同步切換）
    await chrome.storage.local.set({ panelVisible: nextState });
});