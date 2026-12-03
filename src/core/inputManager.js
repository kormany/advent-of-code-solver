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

async function getPuzzleInput(year, day, user) {
    const key = `input_${user}_${year}_${day}`;

    const cached = await chrome.storage.local.get(key);

    if (cached[key] !== undefined) {
        console.log(messages.INPUT_CACHED);

        return {
            input: cached[key],
            source: "cache"
        };
    }

    const input = await fetchPuzzleInput(year, day);

    await chrome.storage.local.set({
        [key]: input
    });

    console.log(messages.INPUT_RETRIEVED);

    return {
        input,
        source: "server"
    };
}