(() => {
    function invalid(numbers, preamble = 25) {
        for (let i = preamble; i < numbers.length; i++) {
            const seen = new Set();
            let valid = false;
            for (let j = i - preamble; j < i; j++) {
                if (seen.has(numbers[i] - numbers[j])) {
                    valid = true;
                    break;
                }
                seen.add(numbers[j]);
            }
            if (!valid) return numbers[i];
        }
        throw new Error('No invalid number found.');
    }

    function weakness(input) {
        const numbers = input.trim().split(/\s+/).map(Number);
        const target = invalid(numbers);
        for (let start = 0; start < numbers.length; start++) {
            let sum = numbers[start];
            for (let end = start + 1; end < numbers.length; end++) {
                sum += numbers[end];
                if (sum === target) {
                    const range = numbers.slice(start, end + 1);
                    return Math.min(...range) + Math.max(...range);
                }
                if (sum > target) break;
            }
        }
        throw new Error('No contiguous range found.');
    }

    registerSolver(2020, 9, 1, function(input) {
        return invalid(input.trim().split(/\s+/).map(Number));
    });

    registerSolver(2020, 9, 2, function(input) {
        return weakness(input);
    });
})();
