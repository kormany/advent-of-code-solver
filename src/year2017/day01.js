(() => {
    function solve(input, offset) {
        const digits = input.trim().split('').map(Number);
        let total = 0;
        for (let i = 0; i < digits.length; i++) {
            if (digits[i] === digits[(i + offset) % digits.length]) total += digits[i];
        }
        return total;
    }
    registerSolver(2017, 1, 1, input => solve(input, 1));
    registerSolver(2017, 1, 2, input => solve(input, input.trim().length / 2));
})();
