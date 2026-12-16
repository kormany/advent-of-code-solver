(() => {
    function solve(input, part) {
        const start = input
            .trim()
            .split(/\r?\n/)
            .map(line => Number(line.split(': ')[1]));
        if (part === 1) {
            const pos = start.slice(),
                score = [0, 0];
            let rolls = 0,
                turn = 0;
            while (Math.max(...score) < 1000) {
                let move = 0;
                for (let i = 0; i < 3; i++) move += (rolls++ % 100) + 1;
                pos[turn] = ((pos[turn] + move - 1) % 10) + 1;
                score[turn] += pos[turn];
                turn = 1 - turn;
            }
            return Math.min(...score) * rolls;
        }
        const memo = new Map(),
            outcomes = [
                [3, 1],
                [4, 3],
                [5, 6],
                [6, 7],
                [7, 6],
                [8, 3],
                [9, 1]
            ];

        function wins(a, b, sa, sb) {
            if (sb >= 21) return [0n, 1n];
            const key = [a, b, sa, sb].join(',');
            if (memo.has(key)) return memo.get(key);
            let first = 0n,
                second = 0n;
            for (const [roll, count] of outcomes) {
                const next = ((a + roll - 1) % 10) + 1;
                const [other, self] = wins(b, next, sb, sa + next);
                first += self * BigInt(count);
                second += other * BigInt(count);
            }
            const result = [first, second];
            memo.set(key, result);
            return result;
        }

        const [a, b] = wins(...start, 0, 0);
        return (a > b ? a : b).toString();
    }

    registerSolver(2021, 21, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2021, 21, 2, function(input) {
        return solve(input, 2);
    });
})();
