(() => {
    function parse(input, boost) {
        let army = 0;
        const groups = [];
        for (const line of input.trim().split(/\r?\n/)) {
            if (!line.trim()) continue;
            if (line.endsWith(':')) {
                army = line.startsWith('Immune') ? 0 : 1;
                continue;
            }
            const [, units, hp, traits, attack, type, initiative] = line.match(
                new RegExp(
                    '(\\d+) units each with (\\d+) hit points' +
                    '(?: \\(([^)]+)\\))? with an attack that does ' +
                    '(\\d+) (\\w+) damage at initiative (\\d+)'
                )
            );
            const weak = new Set(),
                immune = new Set();
            for (const trait of (traits || '').split('; ')) {
                if (!trait) continue;
                const [kind, types] = trait.split(' to ');
                for (const t of types.split(', '))
                    (kind === 'weak' ? weak : immune).add(t);
            }
            groups.push({
                army,
                units: Number(units),
                hp: Number(hp),
                attack: Number(attack) + (army === 0 ? boost : 0),
                type,
                initiative: Number(initiative),
                weak,
                immune
            });
        }
        return groups;
    }

    function fight(input, boost) {
        let groups = parse(input, boost);
        const power = group => group.units * group.attack;
        const damage = (a, b) =>
            b.immune.has(a.type) ? 0 : power(a) * (b.weak.has(a.type) ? 2 : 1);
        while (new Set(groups.map(g => g.army)).size > 1) {
            const selected = new Set(),
                targets = new Map();
            groups.sort(
                (a, b) => power(b) - power(a) || b.initiative - a.initiative
            );
            for (const group of groups) {
                const target = groups
                    .filter(
                        other =>
                            other.army !== group.army &&
                            !selected.has(other) &&
                            damage(group, other) > 0
                    )
                    .sort(
                        (a, b) =>
                            damage(group, b) - damage(group, a) ||
                            power(b) - power(a) ||
                            b.initiative - a.initiative
                    )[0];
                if (target) {
                    selected.add(target);
                    targets.set(group, target);
                }
            }
            let killed = 0;
            groups.sort((a, b) => b.initiative - a.initiative);
            for (const group of groups) {
                const target = targets.get(group);
                if (group.units <= 0 || !target || target.units <= 0) continue;
                const losses = Math.min(
                    target.units,
                    Math.floor(damage(group, target) / target.hp)
                );
                target.units -= losses;
                killed += losses;
            }
            groups = groups.filter(g => g.units > 0);
            if (!killed) return { winner: -1, units: 0 };
        }
        return {
            winner: groups[0]?.army,
            units: groups.reduce((sum, g) => sum + g.units, 0)
        };
    }

    registerSolver(2018, 24, 1, function(input) {
        return fight(input, 0).units;
    });

    registerSolver(2018, 24, 2, function(input) {
        for (let boost = 0; ; boost++) {
            const result = fight(input, boost);
            if (result.winner === 0) return result.units;
        }
    });
})();
