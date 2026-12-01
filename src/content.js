console.log("Advent of Code Solver extension loaded.");

async function main() {
    const puzzle = detectPuzzle();

    if (!puzzle) {
        console.log("No puzzle detected on the current page.");
        return;
    }

    const user = getCurrentUser();

    if (!user) {
        console.log("The user is not logged in.");
        return;
    }

    if (puzzle.completed) {
        console.log("Both puzzle parts have already been solved.");
        return;
    }

    const { year, day, part } = puzzle;

    console.log("Puzzle detected:", {
        year,
        day,
        part
    });

    const solver = getSolver(year, day, part);

    if (!solver) {
        console.log("No solver available for this puzzle.");
        return;
    }

    const input = await getPuzzleInput(year, day, user);

    const result = await solver(input);

    console.log("Puzzle result:", result);

    insertAnswer(result);
}

main().catch(error => {
    console.error(error);
});