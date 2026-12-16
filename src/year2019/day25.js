(() => {
    const reverse = {
        north: 'south',
        south: 'north',
        east: 'west',
        west: 'east'
    };
    const dangerous = new Set([
        'infinite loop',
        'giant electromagnet',
        'molten lava',
        'escape pod',
        'photons'
    ]);

    function parseRoom(text) {
        const matches = [...text.matchAll(/^== (.+) ==$/gm)];
        if (!matches.length) return null;
        const last = matches.at(-1),
            room = text.slice(last.index);

        function list(heading) {
            const section = room.split(heading + '\n')[1];
            return section
                ? section
                      .split('\n\n')[0]
                      .split('\n')
                      .filter(line => line.startsWith('- '))
                      .map(line => line.slice(2))
                : [];
        }

        return {
            name: last[1],
            doors: list('Doors here lead:'),
            items: list('Items here:')
        };
    }

    function part1(input) {
        const computer = new Aoc2019Intcode(input);
        const text = outputs => String.fromCharCode(...outputs);
        const command = value => text(computer.command(value));
        const initial = parseRoom(text(computer.drain()));
        const seen = new Set(),
            graph = new Map(),
            inventory = [];
        let pressureDirection, passcode;

        function explore(room) {
            seen.add(room.name);
            graph.set(room.name, new Map());
            for (const item of room.items)
                if (!dangerous.has(item)) {
                    const response = command('take ' + item);
                    if (response.includes('You take the')) inventory.push(item);
                }
            for (const direction of room.doors) {
                if (graph.get(room.name).has(direction)) continue;
                const response = command(direction),
                    code = response.match(/typing (\d+) on the keypad/);
                if (code) {
                    passcode = code[1];
                    return;
                }
                if (response.includes('Alert!')) {
                    pressureDirection = direction;
                    continue;
                }
                const next = parseRoom(response);
                if (!next) throw new Error('Could not parse ship room.');
                graph.get(room.name).set(direction, next.name);
                if (!seen.has(next.name)) explore(next);
                if (passcode) return;
                graph.get(next.name).set(reverse[direction], room.name);
                command(reverse[direction]);
            }
        }

        explore(initial);
        if (passcode) return passcode;
        const queue = [[initial.name, []]],
            visited = new Set([initial.name]);
        let route;
        for (let i = 0; i < queue.length; i++) {
            const [room, path] = queue[i];
            if (room === 'Security Checkpoint') {
                route = path;
                break;
            }
            for (const [direction, next] of graph.get(room))
                if (!visited.has(next)) {
                    visited.add(next);
                    queue.push([next, [...path, direction]]);
                }
        }
        if (!route || !pressureDirection)
            throw new Error('Security checkpoint not found.');
        for (const direction of route) command(direction);
        let held = new Set(inventory);
        for (let mask = 0; mask < 2 ** inventory.length; mask++) {
            for (let i = 0; i < inventory.length; i++) {
                const item = inventory[i],
                    wanted = Boolean(mask & (1 << i));
                if (wanted && !held.has(item)) {
                    command('take ' + item);
                    held.add(item);
                }
                if (!wanted && held.has(item)) {
                    command('drop ' + item);
                    held.delete(item);
                }
            }
            const response = command(pressureDirection),
                code = response.match(/typing (\d+) on the keypad/);
            if (code) return code[1];
        }
        throw new Error('No valid inventory combination found.');
    }

    registerSolver(2019, 25, 1, function(input) {
        return part1(input);
    });
})();
