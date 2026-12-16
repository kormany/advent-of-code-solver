(() => {
    function battle(input, elfPower, stopOnElfDeath) {
        const grid = input
            .trim()
            .split(/\r?\n/)
            .map(row => [...row]);
        const units = [],
            occupied = new Map();
        const width = grid[0].length;
        const key = (x, y) => y * width + x;
        const neighbors = position => [
            position - width,
            position - 1,
            position + 1,
            position + width
        ];
        grid.forEach((row, y) =>
            row.forEach((cell, x) => {
                if (cell !== 'E' && cell !== 'G') return;
                const unit = {
                    position: key(x, y),
                    team: cell,
                    hp: 200,
                    power: cell === 'E' ? elfPower : 3
                };
                units.push(unit);
                occupied.set(unit.position, unit);
                row[x] = '.';
            })
        );
        const open = position =>
            grid[Math.floor(position / width)]?.[position % width] === '.' &&
            !occupied.has(position);

        function distances(start, allow) {
            const distance = new Map([[start, 0]]),
                queue = [start];
            for (let i = 0; i < queue.length; i++)
                for (const next of neighbors(queue[i])) {
                    if (distance.has(next) || (!open(next) && next !== allow))
                        continue;
                    distance.set(next, distance.get(queue[i]) + 1);
                    queue.push(next);
                }
            return distance;
        }

        let rounds = 0;
        while (true) {
            units.sort((a, b) => a.position - b.position);
            let changed = false;
            for (const unit of units) {
                if (unit.hp <= 0) continue;
                const enemies = units.filter(
                    other => other.hp > 0 && other.team !== unit.team
                );
                if (!enemies.length)
                    return {
                        outcome:
                            rounds *
                            units.reduce(
                                (sum, u) => sum + Math.max(0, u.hp),
                                0
                            ),
                        winner: unit.team
                    };
                const adjacent = () =>
                    neighbors(unit.position)
                        .map(p => occupied.get(p))
                        .filter(other => other && other.team !== unit.team);
                if (!adjacent().length) {
                    const targets = new Set(
                        enemies.flatMap(enemy =>
                            neighbors(enemy.position).filter(open)
                        )
                    );
                    const distance = distances(unit.position);
                    const reachable = [...targets]
                        .filter(p => distance.has(p))
                        .sort(
                            (a, b) => distance.get(a) - distance.get(b) || a - b
                        );
                    if (reachable.length) {
                        const reverse = distances(reachable[0], unit.position);
                        const steps = neighbors(unit.position)
                            .filter(p => open(p) && reverse.has(p))
                            .sort(
                                (a, b) =>
                                    reverse.get(a) - reverse.get(b) || a - b
                            );
                        occupied.delete(unit.position);
                        unit.position = steps[0];
                        occupied.set(unit.position, unit);
                        changed = true;
                    }
                }
                const target = adjacent().sort(
                    (a, b) => a.hp - b.hp || a.position - b.position
                )[0];
                if (target) {
                    changed = true;
                    target.hp -= unit.power;
                    if (target.hp <= 0) {
                        occupied.delete(target.position);
                        if (stopOnElfDeath && target.team === 'E') return null;
                    }
                }
            }
            if (!changed) throw new Error('Combat ended in a stalemate.');
            rounds++;
        }
    }

    registerSolver(2018, 15, 1, function(input) {
        return battle(input, 3, false).outcome;
    });

    registerSolver(2018, 15, 2, function(input) {
        for (let power = 3; power <= 200; power++) {
            const result = battle(input, power, true);
            if (result?.winner === 'E') return result.outcome;
        }
        throw new Error('No lossless elf victory found.');
    });
})();
