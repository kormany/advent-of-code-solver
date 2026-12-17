import { messages } from './core/messages.js';
import { getSettings } from './core/settingsManager.js';
import { log, setLoggingEnabled } from './core/logger.js';
import { detectPuzzle, getCurrentUser } from './core/puzzleDetector.js';
import { getPuzzleInput } from './core/inputManager.js';
import { getSolver } from './core/solverRegistry.js';
import { insertAnswer } from './core/answerManager.js';

const state = {
    year: null,
    day: null,
    part: null,
    solverAvailable: false,
    inputStatus: null,
    answer: null,
    executionTime: null,
    message: null,
    status: "loading"
};

async function main() {
    const settings = await getSettings();

    setLoggingEnabled(settings.consoleLogging);

    log(messages.EXTENSION_LOADED);

    if (!settings.enabled) {
        state.message = messages.EXTENSION_DISABLED;
        state.status = "warning";

        log(state.message);
        return;
    }

    const puzzle = detectPuzzle();

    if (!puzzle) {
        state.message = messages.NO_PUZZLE;
        state.status = "warning";

        log(state.message);
        return;
    }

    const { year, day, part } = puzzle;

    state.year = year;
    state.day = day;
    state.part = part;

    const user = getCurrentUser();

    if (!user) {
        state.message = messages.NOT_LOGGED_IN;
        state.status = "warning";

        log(state.message);
        return;
    }

    if (puzzle.completed) {
        state.message = messages.PUZZLE_COMPLETED;
        state.status = "success";

        log(state.message);
        return;
    }

    log(messages.PUZZLE_DETECTED, {
        year,
        day,
        part
    });

    const solver = getSolver(year, day, part);

    if (!solver) {
        state.message = messages.NO_SOLVER;
        state.status = "warning";

        log(state.message);
        return;
    }

    state.solverAvailable = true;

    const { input, source } = await getPuzzleInput(year, day, user);

    state.inputStatus = source;

    const startTime = performance.now();

    const answer = await solver(input);

    const endTime = performance.now();

    state.answer = String(answer);
    state.executionTime = endTime - startTime;

    log(messages.PUZZLE_ANSWER, answer);
    log(messages.EXECUTION_TIME, state.executionTime, "ms");

    const currentSettings = await getSettings();

    if (!currentSettings.enabled) {
        resetState();

        state.message = messages.EXTENSION_DISABLED;
        state.status = "warning";

        return;
    }

    if (currentSettings.autoInsert) {
        insertAnswer(answer);

        state.message = messages.ANSWER_INSERTED;
        state.status = "success";
    } else {
        state.message = messages.ANSWER_CALCULATED;
        state.status = "success";

        log(state.message);
    }
}

let processing = false;
let updatePending = false;

async function refreshPuzzle() {
    updatePending = true;

    if (processing) {
        return;
    }

    processing = true;

    try {
        while (updatePending) {
            updatePending = false;

            resetState();

            try {
                await main();
            } catch (error) {
                state.message = error.message;
                state.status = "error";

                console.error(error);
            }
        }
    } finally {
        processing = false;
    }
}

function resetState() {
    Object.assign(state, {
        year: null,
        day: null,
        part: null,
        solverAvailable: false,
        inputStatus: null,
        answer: null,
        executionTime: null,
        message: null,
        status: "loading"
    });
}

export function start() {
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
        if (message.type === "GET_STATE") {
            sendResponse(state);
        }
    });

    chrome.storage.onChanged.addListener((changes, areaName) => {
        if (areaName === "local" && changes.settings) {
            refreshPuzzle();
        }
    });

    refreshPuzzle();
}
