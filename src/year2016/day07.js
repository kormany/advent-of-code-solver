(() => {
    function segments(line) {
        const parts = line.split(/[\[\]]/);
        return [
            parts.filter((_, i) => i % 2 === 0),
            parts.filter((_, i) => i % 2 === 1)
        ];
    }

    function hasAbba(text) {
        for (let i = 0; i + 3 < text.length; i++) {
            if (
                text[i] !== text[i + 1] &&
                text[i] === text[i + 3] &&
                text[i + 1] === text[i + 2]
            )
                return true;
        }
        return false;
    }

    registerSolver(2016, 7, 1, function(input) {
        return input
            .trim()
            .split(/\r?\n/)
            .filter(line => {
                const [outside, inside] = segments(line);
                return outside.some(hasAbba) && !inside.some(hasAbba);
            }).length;
    });

    registerSolver(2016, 7, 2, function(input) {
        return input
            .trim()
            .split(/\r?\n/)
            .filter(line => {
                const [outside, inside] = segments(line);
                for (const text of outside) {
                    for (let i = 0; i + 2 < text.length; i++) {
                        const [a, b, c] = text.slice(i, i + 3);
                        if (
                            a === c &&
                            a !== b &&
                            inside.some(part => part.includes(b + a + b))
                        )
                            return true;
                    }
                }
                return false;
            }).length;
    });
})();
