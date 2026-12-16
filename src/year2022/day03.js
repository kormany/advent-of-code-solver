(() => {
    function priority(letter) {
        return (
            'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'.indexOf(
                letter
            ) + 1
        );
    }

    registerSolver(2022, 3, 1, function(input) {
        let sum = 0;
        for (const line of input.trim().split(/\r?\n/)) {
            const middle = line.length / 2;
            const common = [...line.slice(0, middle)].find(c =>
                line.slice(middle).includes(c)
            );
            sum += priority(common);
        }
        return sum;
    });

    registerSolver(2022, 3, 2, function(input) {
        const lines = input.trim().split(/\r?\n/);
        let sum = 0;
        for (let i = 0; i < lines.length; i += 3) {
            const common = [...lines[i]].find(
                c => lines[i + 1].includes(c) && lines[i + 2].includes(c)
            );
            sum += priority(common);
        }
        return sum;
    });
})();
