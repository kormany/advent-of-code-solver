(() => {
    function solve(input, wantWin) {
        const [bossHealth, bossDamage, bossArmor] = input
            .match(/\d+/g).map(Number);
        const weapons = [
            [8, 4, 0], [10, 5, 0], [25, 6, 0], [40, 7, 0], [74, 8, 0]
        ];
        const armor = [
            [0, 0, 0], [13, 0, 1], [31, 0, 2], [53, 0, 3], [75, 0, 4],
            [102, 0, 5]
        ];
        const rings = [
            [0, 0, 0], [0, 0, 0], [25, 1, 0], [50, 2, 0], [100, 3, 0],
            [20, 0, 1], [40, 0, 2], [80, 0, 3]
        ];
        let best = wantWin ? Infinity : -Infinity;
        for (const weapon of weapons) {
            for (const protection of armor) {
                for (let i = 0; i < rings.length; i++) {
                    for (let j = i + 1; j < rings.length; j++) {
                        const [cost, damage, defense] = [
                            weapon, protection, rings[i], rings[j]
                        ].reduce((sum, item) =>
                            sum.map((value, k) => value + item[k]),
                            [0, 0, 0]);
                        const turnsToWin = Math.ceil(
                            bossHealth / Math.max(1, damage - bossArmor)
                        );
                        const turnsToLose = Math.ceil(
                            100 / Math.max(1, bossDamage - defense)
                        );
                        const wins = turnsToWin <= turnsToLose;
                        if (wins === wantWin)
                            best = wantWin ? Math.min(best, cost) :
                                Math.max(best, cost);
                    }
                }
            }
        }
        return best;
    }

    registerSolver(2015, 21, 1, function(input) {
        return solve(input, true);
    });

    registerSolver(2015, 21, 2, function(input) {
        return solve(input, false);
    });
})();
