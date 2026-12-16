(() => {
    function solve(input) {
        const directions = {
            n: [0, 1, -1],
            ne: [1, 0, -1],
            se: [1, -1, 0],
            s: [0, -1, 1],
            sw: [-1, 0, 1],
            nw: [-1, 1, 0]
        };
        const position = [0, 0, 0];
        const distance = () => Math.max(...position.map(Math.abs));
        let farthest = 0;
        for (const step of input.trim().split(',')) {
            const direction = directions[step];
            for (let i = 0; i < 3; i++) position[i] += direction[i];
            farthest = Math.max(farthest, distance());
        }
        return [distance(), farthest];
    }

    registerSolver(2017, 11, 1, function(input) {
        return solve(input)[0];
    });

    registerSolver(2017, 11, 2, function(input) {
        return solve(input)[1];
    });
})();
