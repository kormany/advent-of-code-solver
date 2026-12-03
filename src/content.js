console.log(messages.EXTENSION_LOADED);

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

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "GET_STATE") {
        sendResponse(state);
    }
});

async function main() {
    const puzzle = detectPuzzle();

    if (!puzzle) {
        state.message = messages.NO_PUZZLE;
        state.status = "warning";

        console.log(state.message);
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

        console.log(state.message);
        return;
    }

    if (puzzle.completed) {
        state.message = messages.PUZZLE_COMPLETED;
        state.status = "success";

        console.log(state.message);
        return;
    }

    console.log(messages.PUZZLE_DETECTED, {
        year,
        day,
        part
    });

    const solver = getSolver(year, day, part);

    if (!solver) {
        state.message = messages.NO_SOLVER;
        state.status = "warning";

        console.log(state.message);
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

    console.log(messages.PUZZLE_ANSWER, answer);
    console.log(messages.EXECUTION_TIME, state.executionTime, "ms");

    insertAnswer(answer);

    state.message = messages.ANSWER_INSERTED;
    state.status = "success";
}

main().catch(error => {
    state.message = error.message;
    state.status = "error";

    console.error(error);
});