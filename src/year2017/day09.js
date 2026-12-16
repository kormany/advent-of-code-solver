(() => {
    function scan(input) {
        let depth = 0,
            score = 0,
            garbage = 0,
            inside = false;
        for (let i = 0; i < input.length; i++) {
            const char = input[i];
            if (inside) {
                if (char === '!') i++;
                else if (char === '>') inside = false;
                else garbage++;
            } else if (char === '<') inside = true;
            else if (char === '{') score += ++depth;
            else if (char === '}') depth--;
        }
        return { score, garbage };
    }

    registerSolver(2017, 9, 1, function(input) {
        return scan(input).score;
    });

    registerSolver(2017, 9, 2, function(input) {
        return scan(input).garbage;
    });
})();
