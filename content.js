console.log("Advent of Code Solver extension loaded.");

const match = window.location.pathname.match(
    /^\/(\d{4})\/day\/(\d+)\/?$/
);

const puzzle = document.querySelector("article.day-desc");
const userElement = document.querySelector("header .user");
const loggedIn = userElement !== null;

if (match && puzzle) {
    if (!loggedIn) {
        console.log("The user is not logged in.");
    } else {
        const year = Number(match[1]);
        const day = Number(match[2]);

        const part = Number(
            document.querySelector('input[name="level"]')?.value
        ) || null;

        const completed = part === null &&
            document.querySelector(".day-success") !== null;

        if (completed) {
            console.log("Both puzzle parts have already been solved.");
        } else {
            console.log("Puzzle detected:", {
                year,
                day,
                part
            });

            const user = userElement.firstChild?.textContent?.trim();

            if (user) {
                getPuzzleInput(year, day, user)
                    .then(input => {
                        console.log("Puzzle input length:", input.length);
                    })
                    .catch(error => {
                        console.error(error);
                    });
            } else {
                console.error("Unable to identify the current user.");
            }
        }
    }
} else {
    console.log("No puzzle detected on the current page.");
}

async function fetchPuzzleInput(year, day) {
    const url = `/${year}/day/${day}/input`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(
            `Failed to retrieve puzzle input: HTTP ${response.status}`
        );
    }

    return await response.text();
}

async function getPuzzleInput(year, day, user) {
    const key = `input_${user}_${year}_${day}`;

    const cached = await chrome.storage.local.get(key);

    if (cached[key] !== undefined) {
        console.log("Puzzle input loaded from cache.");
        return cached[key];
    }

    const input = await fetchPuzzleInput(year, day);

    await chrome.storage.local.set({
        [key]: input
    });

    console.log("Puzzle input retrieved and cached.");

    return input;
}