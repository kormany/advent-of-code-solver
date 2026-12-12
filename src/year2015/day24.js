(() => {
    function solve(input, groups) {
        const weights = input.trim().split(/\s+/).map(Number)
            .sort((a, b) => b - a);
        const target = weights.reduce((sum, weight) => sum + weight, 0) /
            groups;
        const memo = new Map();

        function canPartition(remaining, count) {
            if (count === 1) return true;
            const key = `${count}:${remaining.join(',')}`;
            if (memo.has(key)) return memo.get(key);
            const selected = new Set([0]);

            function findGroup(start, sum) {
                if (sum === target)
                    return canPartition(
                        remaining.filter((_, i) => !selected.has(i)),
                        count - 1);
                for (let i = start; i < remaining.length; i++) {
                    if (sum + remaining[i] > target) continue;
                    selected.add(i);
                    if (findGroup(i + 1, sum + remaining[i])) return true;
                    selected.delete(i);
                }
                return false;
            }
            const possible = findGroup(1, remaining[0]);
            memo.set(key, possible);
            return possible;
        }
        for (let size = 1; size <= weights.length; size++) {
            let best = null;
            const selected = new Set();

            function search(start, left, sum, product) {
                if (left === 0) {
                    if (sum !== target || (best !== null && product >= best))
                        return;
                    if (canPartition(
                        weights.filter((_, i) => !selected.has(i)),
                        groups - 1))
                        best = product;
                    return;
                }
                for (let i = start; i <= weights.length - left; i++) {
                    if (sum + weights[i] > target) continue;
                    selected.add(i);
                    search(i + 1, left - 1, sum + weights[i],
                        product * BigInt(weights[i]));
                    selected.delete(i);
                }
            }
            search(0, size, 0, 1n);
            if (best !== null) return best.toString();
        }
        throw new Error('No valid grouping found.');
    }

    registerSolver(2015, 24, 1, function(input) {
        return solve(input, 3);
    });

    registerSolver(2015, 24, 2, function(input) {
        return solve(input, 4);
    });
})();
