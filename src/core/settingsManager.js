export const defaultSettings = Object.freeze({
    enabled: true,
    autoInsert: false,
    consoleLogging: true,
});

export async function getSettings() {
    const { settings } = await chrome.storage.local.get("settings");

    return {
        ...defaultSettings,
        ...settings
    };
}

export async function saveSettings(settings) {
    await chrome.storage.local.set({
        settings: {
            ...defaultSettings,
            ...settings
        }
    });
}

export async function getCachedInputKeys() {
    const items = await chrome.storage.local.get(null);

    return Object.keys(items).filter(
        key => key.startsWith("input_")
    );
}

export async function clearInputCache() {
    const keys = await getCachedInputKeys();

    await chrome.storage.local.remove(keys);
}
