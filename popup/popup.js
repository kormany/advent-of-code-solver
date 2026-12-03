document.getElementById("version").textContent =
    `v${chrome.runtime.getManifest().version}`;

document.getElementById("solver-status").textContent =
    messages.SOLVER_STATUS_UNKNOWN;

document.getElementById("input-status").textContent =
    messages.INPUT_NOT_LOADED;

document.getElementById("execution-time").textContent =
    `${messages.EXECUTION_TIME} -`;

async function getState() {
    const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });

    if (tab?.id === undefined) {
        throw new Error(messages.NO_ACTIVE_TAB);
    }

    if (!tab.url?.startsWith("https://adventofcode.com/")) {
        return null;
    }

    return await chrome.tabs.sendMessage(tab.id, {
        type: "GET_STATE"
    });
}

function renderState(state) {
    document.getElementById("year").textContent =
        state.year ?? "-";

    document.getElementById("day").textContent =
        state.day ?? "-";

    document.getElementById("part").textContent =
        state.part ?? "-";

    document.getElementById("answer").textContent =
        state.answer ?? "-";

    const solverStatus = document.getElementById("solver-status");

    if (state.solverAvailable) {
        solverStatus.textContent = messages.SOLVER_AVAILABLE;
        solverStatus.className = "success";
    } else {
        solverStatus.textContent = messages.SOLVER_STATUS_UNKNOWN;
        solverStatus.className = "";
    }

    const inputStatus = document.getElementById("input-status");

    if (state.inputStatus === "cache") {
        inputStatus.textContent = messages.INPUT_CACHED;
    } else if (state.inputStatus === "server") {
        inputStatus.textContent = messages.INPUT_RETRIEVED;
    } else {
        inputStatus.textContent = messages.INPUT_NOT_LOADED;
    }

    document.getElementById("execution-time").textContent =
        state.executionTime !== null
            ? `${messages.EXECUTION_TIME} ${state.executionTime.toFixed(2)} ms`
            : `${messages.EXECUTION_TIME} -`;

    const message = document.getElementById("message");

    message.textContent =
        state.message ?? messages.PROCESSING;

    message.className = state.status;
}

async function refreshState() {
    const message = document.getElementById("message");

    try {
        const state = await getState();

        if (!state) {
            message.textContent = messages.EXTENSION_UNAVAILABLE;
            message.className = "warning";
            return;
        }

        renderState(state);

        if (state.status === "loading") {
            setTimeout(refreshState, 250);
        }
    } catch (error) {
        message.textContent = messages.EXTENSION_UNAVAILABLE;
        message.className = "warning";

        console.error(error);
    }
}

const puzzleView = document.getElementById("puzzle-view");
const settingsView = document.getElementById("settings-view");
const settingsButton = document.getElementById("settings-button");

const settingsIcon = document.getElementById("settings-icon");
const backIcon = document.getElementById("back-icon");

settingsButton.addEventListener("click", async () => {
    const showSettings = settingsView.hidden;

    puzzleView.hidden = showSettings;
    settingsView.hidden = !showSettings;

    settingsIcon.toggleAttribute("hidden", showSettings);
    backIcon.toggleAttribute("hidden", !showSettings);

    settingsButton.title = showSettings
        ? "Back to puzzle"
        : "Settings";

    settingsButton.setAttribute(
        "aria-label",
        settingsButton.title
    );

    if (showSettings) {
        try {
            await renderSettings();
            await updateCacheCount();
        } catch (error) {
            showSettingsMessage(
                messages.SETTINGS_LOAD_FAILED,
                "error"
            );

            console.error(error);
        }
    }
});

async function renderSettings() {
    const settings = await getSettings();

    for (const key of Object.keys(defaultSettings)) {
        document.getElementById(key).checked = settings[key];
    }
}

async function handleSettingsChange() {
    const settings = {};

    for (const key of Object.keys(defaultSettings)) {
        settings[key] = document.getElementById(key).checked;
    }

    try {
        await saveSettings(settings);

        showSettingsMessage(
            `${messages.SETTINGS_SAVED} ${messages.SETTINGS_RELOAD_REQUIRED}`,
            "success"
        );
    } catch (error) {
        showSettingsMessage(
            messages.SETTINGS_SAVE_FAILED,
            "error"
        );

        console.error(error);
    }
}

for (const key of Object.keys(defaultSettings)) {
    document.getElementById(key).addEventListener(
        "change",
        handleSettingsChange
    );
}

async function handleSettingsChange() {
    const settings = {};

    for (const key of Object.keys(defaultSettings)) {
        settings[key] = document.getElementById(key).checked;
    }

    try {
        await saveSettings(settings);

        showSettingsMessage(
            `${messages.SETTINGS_SAVED} ${messages.SETTINGS_RELOAD_REQUIRED}`,
            "success"
        );
    } catch (error) {
        showSettingsMessage(
            messages.SETTINGS_SAVE_FAILED,
            "error"
        );

        console.error(error);
    }
}

for (const key of Object.keys(defaultSettings)) {
    document.getElementById(key).addEventListener(
        "change",
        handleSettingsChange
    );
}

async function updateCacheCount() {
    const keys = await getCachedInputKeys();

    document.getElementById("cache-count").textContent =
        keys.length;

    document.getElementById("clear-cache-button").disabled =
        keys.length === 0;
}

document.getElementById("clear-cache-button")
    .addEventListener("click", async () => {
        if (!confirm(messages.INPUT_CACHE_CLEAR_CONFIRM)) {
            return;
        }

        try {
            await clearInputCache();
            await updateCacheCount();

            showSettingsMessage(
                messages.INPUT_CACHE_CLEARED,
                "success"
            );
        } catch (error) {
            showSettingsMessage(
                messages.INPUT_CACHE_CLEAR_FAILED,
                "error"
            );

            console.error(error);
        }
    });

document.getElementById("reset-settings-button")
    .addEventListener("click", async () => {
        try {
            await resetSettings();
            await renderSettings();

            showSettingsMessage(
                `${messages.SETTINGS_RESET} ${messages.SETTINGS_RELOAD_REQUIRED}`,
                "success"
            );
        } catch (error) {
            showSettingsMessage(
                messages.SETTINGS_RESET_FAILED,
                "error"
            );

            console.error(error);
        }
    });

function showSettingsMessage(text, status) {
    const message = document.getElementById("settings-message");

    message.textContent = text;
    message.className = status;
}

refreshState();