(() => {
    function calculateShortestInstructionLength(line) {
        for (let i = 1; i < line.length; i++) {
            const pattern = new Array(i).fill('?');
            let isShortest = true;

            for (let j = 0; i * j < line.length; j++) {
                for (let k = 0; k < i && i * j + k < line.length; k++) {
                    if (line[i * j + k] === '?') continue;
                    if (pattern[k] === '?') pattern[k] = line[i * j + k];
                    else if (pattern[k] !== line[i * j + k]) isShortest = false;
                }
            }

            if (isShortest) {
                return pattern.length;
            }
        }

        return line.length;
    }

    registerSolver(2026, 4, 1, function(input) {
        const lines = input.trim().split(/\r?\n/);
        let sumInstructions = 0;

        for (let line of lines) {
            sumInstructions += calculateShortestInstructionLength(line);
        }

        return sumInstructions;
    });

    registerSolver(2026, 4, 2, function(input) {
        let line = input.replace(/\s/g, '');
        return calculateShortestInstructionLength(line);
    });
})();
