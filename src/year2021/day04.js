(() => {
    function solve(input, part) {
        const [draws, ...blocks] = input.trim().split(/\r?\n\s*\r?\n/);
        const boards = blocks.map(block =>
            block.trim().split(/\s+/).map(Number)
        );
        const marked = new Set(),
            winners = new Set();
        let last;
        for (const number of draws.split(',').map(Number)) {
            marked.add(number);
            for (const board of boards) {
                if (winners.has(board)) continue;
                const won = Array.from({ length: 5 }, (_, i) => i).some(
                    i =>
                        [0, 1, 2, 3, 4].every(j =>
                            marked.has(board[i * 5 + j])
                        ) ||
                        [0, 1, 2, 3, 4].every(j => marked.has(board[j * 5 + i]))
                );
                if (!won) continue;
                winners.add(board);
                last =
                    number *
                    board
                        .filter(n => !marked.has(n))
                        .reduce((a, b) => a + b, 0);
                if (part === 1) return last;
            }
        }
        return last;
    }

    registerSolver(2021, 4, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2021, 4, 2, function(input) {
        return solve(input, 2);
    });
})();
