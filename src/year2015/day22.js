(() => {
    function solve(input, hardMode) {
        const [bossHealth, bossDamage] = input.match(/\d+/g).map(Number);
        let best = Infinity;
        const visited = new Map();
        const spells = [
            { cost: 53, name: 'missile' },
            { cost: 73, name: 'drain' },
            { cost: 113, name: 'shield' },
            { cost: 173, name: 'poison' },
            { cost: 229, name: 'recharge' }
        ];

        function search(state, playerTurn) {
            if (state.spent >= best) return;
            let { health, mana, boss, shield, poison, recharge, spent } = state;
            if (playerTurn && hardMode && --health <= 0) return;
            const armor = shield > 0 ? 7 : 0;
            if (shield > 0) shield--;
            if (poison > 0) {
                boss -= 3;
                poison--;
            }
            if (recharge > 0) {
                mana += 101;
                recharge--;
            }
            if (boss <= 0) {
                best = Math.min(best, spent);
                return;
            }
            const key = [
                health, mana, boss, shield, poison, recharge, playerTurn
            ].join(',');
            if ((visited.get(key) ?? Infinity) <= spent) return;
            visited.set(key, spent);
            if (!playerTurn) {
                health -= Math.max(1, bossDamage - armor);
                if (health > 0)
                    search({
                        health, mana, boss, shield, poison, recharge, spent
                    }, true);
                return;
            }
            for (const { cost, name } of spells) {
                if (cost > mana) continue;
                if ((name === 'shield' && shield) ||
                    (name === 'poison' && poison) ||
                    (name === 'recharge' && recharge))
                    continue;
                const next = {
                    health,
                    mana: mana - cost,
                    boss,
                    shield,
                    poison,
                    recharge,
                    spent: spent + cost
                };
                if (name === 'missile') next.boss -= 4;
                if (name === 'drain') {
                    next.boss -= 2;
                    next.health += 2;
                }
                if (name === 'shield') next.shield = 6;
                if (name === 'poison') next.poison = 6;
                if (name === 'recharge') next.recharge = 5;
                if (next.boss <= 0) best = Math.min(best, next.spent);
                else search(next, false);
            }
        }
        search({
            health: 50,
            mana: 500,
            boss: bossHealth,
            shield: 0,
            poison: 0,
            recharge: 0,
            spent: 0
        }, true);
        return best;
    }

    registerSolver(2015, 22, 1, function(input) {
        return solve(input, false);
    });

    registerSolver(2015, 22, 2, function(input) {
        return solve(input, true);
    });
})();
