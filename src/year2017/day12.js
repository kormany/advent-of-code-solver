(() => {
    function solve(input) {
        const graph = new Map();
        for (const line of input.trim().split(/\r?\n/)) {
            const [id, neighbors] = line.split(' <-> ');
            graph.set(id, neighbors.split(', '));
        }
        const visited = new Set();

        function visit(start) {
            const queue = [start];
            visited.add(start);
            for (let head = 0; head < queue.length; head++) {
                for (const next of graph.get(queue[head])) {
                    if (visited.has(next)) continue;
                    visited.add(next);
                    queue.push(next);
                }
            }
            return queue.length;
        }

        const zero = visit('0');
        let groups = 1;
        for (const id of graph.keys())
            if (!visited.has(id)) {
                visit(id);
                groups++;
            }
        return [zero, groups];
    }

    registerSolver(2017, 12, 1, function(input) {
        return solve(input)[0];
    });

    registerSolver(2017, 12, 2, function(input) {
        return solve(input)[1];
    });
})();
