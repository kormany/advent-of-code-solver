(() => {
    function solve(input, part) {
        const graph = new Map();
        for (const line of input.trim().split(/\s+/)) {
            const [a, b] = line.split('-');
            for (const [from, to] of [
                [a, b],
                [b, a]
            ]) {
                if (!graph.has(from)) graph.set(from, []);
                graph.get(from).push(to);
            }
        }
        const small = [...graph.keys()].filter(s => s === s.toLowerCase());
        const bits = new Map(small.map((s, i) => [s, 1n << BigInt(i)]));
        const memo = new Map();

        function visit(cave, visited, used) {
            if (cave === 'end') return 1;
            const key = `${cave},${visited},${used}`;
            if (memo.has(key)) return memo.get(key);
            let total = 0;
            for (const next of graph.get(cave)) {
                if (next === 'start') continue;
                const bit = bits.get(next) || 0n;
                const repeat = Boolean(visited & bit);
                if (repeat && used) continue;
                total += visit(next, visited | bit, used || repeat);
            }
            memo.set(key, total);
            return total;
        }

        return visit('start', bits.get('start'), part === 1);
    }

    registerSolver(2021, 12, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2021, 12, 2, function(input) {
        return solve(input, 2);
    });
})();
