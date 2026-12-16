(() => {
    function dance(input, rounds) {
        const moves = input.trim().split(',');
        let programs = [...'abcdefghijklmnop'];
        const seen = new Map();
        for (let round = 0; round < rounds; round++) {
            const state = programs.join('');
            if (seen.has(state)) {
                const cycle = round - seen.get(state);
                const skip = Math.floor((rounds - round) / cycle) * cycle;
                if (skip > 0) {
                    round += skip - 1;
                    continue;
                }
            }
            seen.set(state, round);
            for (const move of moves) {
                const [a, b] = move.slice(1).split('/');
                if (move[0] === 's') {
                    const count = Number(a) % programs.length;
                    programs = programs
                        .slice(programs.length - count)
                        .concat(programs.slice(0, programs.length - count));
                } else {
                    const i = move[0] === 'x' ? Number(a) : programs.indexOf(a);
                    const j = move[0] === 'x' ? Number(b) : programs.indexOf(b);
                    [programs[i], programs[j]] = [programs[j], programs[i]];
                }
            }
        }
        return programs.join('');
    }

    registerSolver(2017, 16, 1, function(input) {
        return dance(input, 1);
    });

    registerSolver(2017, 16, 2, function(input) {
        return dance(input, 1000000000);
    });
})();
