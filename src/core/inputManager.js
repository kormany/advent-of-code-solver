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