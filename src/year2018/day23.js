(() => {
    class MinHeap {
        constructor(compare) {
            this.items = [];
            this.compare = compare;
        }
        push(item) {
            const items = this.items;
            let i = items.length;
            items.push(item);
            while (i > 0) {
                const parent = Math.floor((i - 1) / 2);
                if (this.compare(items[parent], item) <= 0) break;
                items[i] = items[parent];
                i = parent;
            }
            items[i] = item;
        }
        pop() {
            const items = this.items,
                result = items[0],
                last = items.pop();
            if (!items.length) return result;
            let i = 0;
            while (2 * i + 1 < items.length) {
                let child = 2 * i + 1;
                if (
                    child + 1 < items.length &&
                    this.compare(items[child + 1], items[child]) < 0
                )
                    child++;
                if (this.compare(last, items[child]) <= 0) break;
                items[i] = items[child];
                i = child;
            }
            items[i] = last;
            return result;
        }
    }

    const parse = input =>
        input
            .trim()
            .split(/\r?\n/)
            .map(line => line.match(/-?\d+/g).map(Number));
    const distance = (a, b) =>
        Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]);

    registerSolver(2018, 23, 1, function(input) {
        const bots = parse(input),
            strongest = bots.reduce((a, b) => (a[3] >= b[3] ? a : b));
        return bots.filter(bot => distance(bot, strongest) <= strongest[3])
            .length;
    });

    registerSolver(2018, 23, 2, function(input) {
        const bots = parse(input);
        const low = [0, 1, 2].map(i =>
            Math.min(...bots.map(bot => bot[i] - bot[3]))
        );
        const high = [0, 1, 2].map(i =>
            Math.max(...bots.map(bot => bot[i] + bot[3]))
        );
        let size = 1;
        while (size < Math.max(...high.map((v, i) => v - low[i] + 1)))
            size *= 2;

        function cubeDistance(point, origin, side) {
            return [0, 1, 2].reduce(
                (sum, i) =>
                    sum +
                    Math.max(
                        origin[i] - point[i],
                        0,
                        point[i] - (origin[i] + side - 1)
                    ),
                0
            );
        }

        const queue = new MinHeap(
            (a, b) =>
                b.count - a.count || a.distance - b.distance || a.size - b.size
        );

        function push(origin, side, candidates) {
            const overlapping = candidates.filter(
                bot => cubeDistance(bot, origin, side) <= bot[3]
            );
            queue.push({
                origin,
                size: side,
                count: overlapping.length,
                distance: cubeDistance([0, 0, 0], origin, side),
                bots: overlapping
            });
        }

        push(low, size, bots);
        while (queue.items.length) {
            const cube = queue.pop();
            if (cube.size === 1) return cube.distance;
            const half = cube.size / 2;
            for (let dx of [0, half])
                for (let dy of [0, half])
                    for (let dz of [0, half]) {
                        push(
                            [
                                cube.origin[0] + dx,
                                cube.origin[1] + dy,
                                cube.origin[2] + dz
                            ],
                            half,
                            cube.bots
                        );
                    }
        }
    });
})();
