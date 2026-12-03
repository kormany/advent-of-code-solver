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

refreshState();