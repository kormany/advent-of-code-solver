(() => {
    const doors = [2, 4, 6, 8],
        stops = [0, 1, 3, 5, 7, 9, 10],
        types = 'ABCD',
        energy = [1, 10, 100, 1000];

    function solve(input, part) {
        const rows = input
            .trim()
            .split(/\r?\n/)
            .map(line => line.match(/[ABCD]/g))
            .filter(Boolean);
        if (part === 2 && rows.length === 2)
            rows.splice(1, 0, [...'DCBA'], [...'DBAC']);
        const depth = rows.length;
        const rooms = doors.map((_, i) => rows.map(row => row[i]).join(''));
        const initial = '.'.repeat(11) + rooms.join('');
        const goal =
            '.'.repeat(11) + [...types].map(ch => ch.repeat(depth)).join('');
        const best = new Map([[initial, 0]]),
            heap = [];

        function push(entry) {
            let i = heap.length;
            heap.push(entry);
            while (i > 0) {
                const parent = (i - 1) >> 1;
                if (heap[parent][0] <= entry[0]) break;
                heap[i] = heap[parent];
                i = parent;
            }
            heap[i] = entry;
        }

        function pop() {
            const first = heap[0],
                last = heap.pop();
            if (!heap.length) return first;
            let i = 0;
            while (i * 2 + 1 < heap.length) {
                let child = i * 2 + 1;
                if (
                    child + 1 < heap.length &&
                    heap[child + 1][0] < heap[child][0]
                )
                    child++;
                if (heap[child][0] >= last[0]) break;
                heap[i] = heap[child];
                i = child;
            }
            heap[i] = last;
            return first;
        }

        const roomIndex = (room, level) => 11 + room * depth + level;

        function clear(state, a, b) {
            const step = Math.sign(b - a);
            for (let x = a + step; x !== b + step; x += step)
                if (state[x] !== '.') return false;
            return true;
        }

        function roomTarget(state, room, ch) {
            let target = -1;
            for (let level = 0; level < depth; level++) {
                const occupant = state[roomIndex(room, level)];
                if (occupant === '.') target = level;
                else if (occupant !== ch) return -1;
            }
            return target;
        }

        push([0, initial]);
        while (heap.length) {
            const [cost, state] = pop();
            if (best.get(state) !== cost) continue;
            if (state === goal) return cost;

            function move(from, to, steps, ch) {
                const next = [...state];
                next[from] = '.';
                next[to] = ch;
                const key = next.join(''),
                    price = cost + steps * energy[types.indexOf(ch)];
                if (price < (best.get(key) ?? Infinity)) {
                    best.set(key, price);
                    push([price, key]);
                }
            }

            for (const x of stops) {
                const ch = state[x];
                if (ch === '.') continue;
                const room = types.indexOf(ch),
                    level = roomTarget(state, room, ch);
                if (level >= 0 && clear(state, x, doors[room]))
                    move(
                        x,
                        roomIndex(room, level),
                        Math.abs(x - doors[room]) + level + 1,
                        ch
                    );
            }
            for (let room = 0; room < 4; room++) {
                let level = 0;
                while (level < depth && state[roomIndex(room, level)] === '.')
                    level++;
                if (level === depth) continue;
                const from = roomIndex(room, level),
                    ch = state[from],
                    target = types.indexOf(ch);
                if (
                    target === room &&
                    Array.from(
                        { length: depth - level },
                        (_, i) => state[roomIndex(room, level + i)]
                    ).every(c => c === ch)
                )
                    continue;
                const destination = roomTarget(state, target, ch);
                if (
                    target !== room &&
                    destination >= 0 &&
                    clear(state, doors[room], doors[target])
                )
                    move(
                        from,
                        roomIndex(target, destination),
                        level +
                            1 +
                            Math.abs(doors[room] - doors[target]) +
                            destination +
                            1,
                        ch
                    );
                for (const x of stops)
                    if (clear(state, doors[room], x))
                        move(
                            from,
                            x,
                            level + 1 + Math.abs(x - doors[room]),
                            ch
                        );
            }
        }
        throw new Error('No amphipod arrangement found.');
    }

    registerSolver(2021, 23, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2021, 23, 2, function(input) {
        return solve(input, 2);
    });
})();
