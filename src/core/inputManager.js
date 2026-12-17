import { messages } from './messages.js';
import { log } from './logger.js';

const INPUT_REQUEST_INTERVAL = 5000;
const INPUT_REQUEST_TIME_KEY = "lastInputRequest";
const INPUT_REQUEST_LOCK = "advent-of-code-solver-input";

async function fetchPuzzleInput(year, day) {
    const url = `/${year}/day/${day}/input`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(
            `${messages.INPUT_FETCH_FAILED} (HTTP ${response.status})`
        );
    }

    return await response.text();
}

async function waitForInputRequest() {
    const stored = await chrome.storage.local.get(
        INPUT_REQUEST_TIME_KEY
    );

    const lastRequest = stored[INPUT_REQUEST_TIME_KEY] ?? 0;

    const elapsed = Date.now() - lastRequest;
    const remaining = INPUT_REQUEST_INTERVAL - elapsed;

    if (remaining > 0) {
        await new Promise(resolve => {
            setTimeout(resolve, remaining);
        });
    }

    await chrome.storage.local.set({
        [INPUT_REQUEST_TIME_KEY]: Date.now()
    });
}

export async function getPuzzleInput(year, day, user) {
    const key = `input_${user}_${year}_${day}`;

    return await navigator.locks.request(
        INPUT_REQUEST_LOCK,
        async () => {
            const cached = await chrome.storage.local.get(key);

            if (cached[key] !== undefined) {
                log(messages.INPUT_CACHED);

                return {
                    input: cached[key],
                    source: "cache"
                };
            }

            await waitForInputRequest();

            const input = await fetchPuzzleInput(year, day);

            await chrome.storage.local.set({
                [key]: input
            });

            log(messages.INPUT_RETRIEVED);

            return {
                input,
                source: "server"
            };
        }
    );
}
