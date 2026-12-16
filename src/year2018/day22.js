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

    function cave(input) {
        const [depth, targetX, targetY] = input.match(/\d+/g).map(Number);
        const erosion = [];

        function region(x, y) {
            if (erosion[y]?.[x] !== undefined) return erosion[y][x] % 3;
            const width = Math.max(x + 1, erosion[0]?.length || 0);
            const height = Math.max(y + 1, erosion.length);
            for (let row = 0; row < height; row++) {
                if (!erosion[row]) erosion[row] = [];
                for (let col = erosion[row].length; col < width; col++) {
                    let index;
                    if (
                        (col === 0 && row === 0) ||
                        (col === targetX && row === targetY)
                    )
                        index = 0;
                    else if (row === 0) index = col * 16807;
                    else if (col === 0) index = row * 48271;
                    else index = erosion[row][col - 1] * erosion[row - 1][col];
                    erosion[row][col] = (index + depth) % 20183;
                }
            }
            return erosion[y][x] % 3;
        }

        return { region, targetX, targetY };
    }

    registerSolver(2018, 22, 1, function(input) {
        const { region, targetX, targetY } = cave(input);
        region(targetX, targetY);
        let risk = 0;
        for (let y = 0; y <= targetY; y++)
            for (let x = 0; x <= targetX; x++) risk += region(x, y);
        return risk;
    });

    registerSolver(2018, 22, 2, function(input) {
        const { region, targetX, targetY } = cave(input);
        const queue = new MinHeap((a, b) => a.priority - b.priority),
            best = new Map();

        function visit(x, y, tool, time) {
            const key = `${x},${y},${tool}`;
            if (time >= (best.get(key) ?? Infinity)) return;
            best.set(key, time);
            queue.push({
                x,
                y,
                tool,
                time,
                key,
                priority:
                    time +
                    Math.abs(x - targetX) +
                    Math.abs(y - targetY) +
                    (tool === 1 ? 0 : 7)
            });
        }

        visit(0, 0, 1, 0);
        while (queue.items.length) {
            const { x, y, tool, time, key } = queue.pop();
            if (best.get(key) !== time) continue;
            if (x === targetX && y === targetY && tool === 1) return time;
            const type = region(x, y);
            for (let nextTool = 0; nextTool < 3; nextTool++)
                if (nextTool !== tool && nextTool !== type)
                    visit(x, y, nextTool, time + 7);
            for (const [dx, dy] of [
                [1, 0],
                [-1, 0],
                [0, 1],
                [0, -1]
            ]) {
                const nx = x + dx,
                    ny = y + dy;
                if (nx >= 0 && ny >= 0 && region(nx, ny) !== tool)
                    visit(nx, ny, tool, time + 1);
            }
        }
    });
})();
