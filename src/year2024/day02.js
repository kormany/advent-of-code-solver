(() => {
    function isSafe(report) {
        const direction = Math.sign(report[1] - report[0]);
        for (let i = 1; i < report.length; i++) {
            const difference = (report[i] - report[i - 1]) * direction;
            if (difference < 1 || difference > 3) return false;
        }
        return true;
    }

    function reports(input) {
        return input
            .trim()
            .split(/\r?\n/)
            .map(line => line.trim().split(/\s+/).map(Number));
    }

    registerSolver(2024, 2, 1, function(input) {
        return reports(input).filter(isSafe).length;
    });

    registerSolver(2024, 2, 2, function(input) {
        return reports(input).filter(
            report =>
                isSafe(report) ||
                report.some((_, i) => isSafe(report.filter((_, j) => j !== i)))
        ).length;
    });
})();
