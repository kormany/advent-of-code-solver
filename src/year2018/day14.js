(() => {
    function recipes(input, findPattern) {
        const target = input.trim(),
            count = Number(target),
            pattern = [...target].map(Number);
        const scores = [3, 7];
        let first = 0,
            second = 1;

        function matches() {
            if (scores.length < pattern.length) return false;
            return pattern.every(
                (digit, i) =>
                    scores[scores.length - pattern.length + i] === digit
            );
        }

        if (findPattern && '37'.includes(target)) return '37'.indexOf(target);
        while (findPattern || scores.length < count + 10) {
            const sum = scores[first] + scores[second];
            if (sum >= 10) {
                scores.push(1);
                if (findPattern && matches())
                    return scores.length - pattern.length;
            }
            scores.push(sum % 10);
            if (findPattern && matches()) return scores.length - pattern.length;
            first = (first + scores[first] + 1) % scores.length;
            second = (second + scores[second] + 1) % scores.length;
        }
        return scores.slice(count, count + 10).join('');
    }

    registerSolver(2018, 14, 1, function(input) {
        return recipes(input, false);
    });

    registerSolver(2018, 14, 2, function(input) {
        return recipes(input, true);
    });
})();
