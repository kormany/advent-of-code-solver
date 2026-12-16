(() => {
    function rotate(grid) {
        return grid[0].split('').map((_, x) =>
            grid
                .map(row => row[x])
                .reverse()
                .join('')
        );
    }

    function orientations(grid) {
        const result = [];
        for (let flip = 0; flip < 2; flip++) {
            let current = flip
                ? grid.map(row => [...row].reverse().join(''))
                : grid;
            for (let turn = 0; turn < 4; turn++) {
                result.push(current);
                current = rotate(current);
            }
        }
        return result;
    }

    function edges(grid) {
        return [
            grid[0],
            grid.map(row => row.at(-1)).join(''),
            grid.at(-1),
            grid.map(row => row[0]).join('')
        ];
    }

    function canonical(edge) {
        const reverse = [...edge].reverse().join('');
        return edge < reverse ? edge : reverse;
    }

    function parse(input) {
        const tiles = input
            .trim()
            .split(/\r?\n\s*\r?\n/)
            .map(block => {
                const [title, ...grid] = block.split(/\r?\n/);
                return { id: Number(title.match(/\d+/)[0]), grid };
            });
        const owners = new Map();
        for (const tile of tiles)
            for (const edge of edges(tile.grid)) {
                const key = canonical(edge);
                if (!owners.has(key)) owners.set(key, new Set());
                owners.get(key).add(tile.id);
            }
        return { tiles, outer: edge => owners.get(canonical(edge)).size === 1 };
    }

    function corners(input) {
        const { tiles, outer } = parse(input);
        return tiles
            .filter(tile => edges(tile.grid).filter(outer).length === 2)
            .reduce((product, tile) => product * BigInt(tile.id), 1n)
            .toString();
    }

    function roughness(input) {
        const { tiles, outer } = parse(input),
            size = Math.sqrt(tiles.length);
        const variants = tiles.flatMap(tile =>
            orientations(tile.grid).map(grid => ({
                id: tile.id,
                grid,
                edges: edges(grid)
            }))
        );
        const board = [],
            used = new Set();

        function place(index) {
            if (index === tiles.length) return true;
            const row = Math.floor(index / size),
                col = index % size;
            for (const tile of variants) {
                if (used.has(tile.id)) continue;
                const [top, right, bottom, left] = tile.edges;
                if (row && board[index - size].edges[2] !== top) continue;
                if (col && board[index - 1].edges[1] !== left) continue;
                if (
                    outer(top) !== (row === 0) ||
                    outer(bottom) !== (row === size - 1) ||
                    outer(left) !== (col === 0) ||
                    outer(right) !== (col === size - 1)
                )
                    continue;
                board.push(tile);
                used.add(tile.id);
                if (place(index + 1)) return true;
                board.pop();
                used.delete(tile.id);
            }
            return false;
        }

        if (!place(0)) throw new Error('No tile arrangement found.');
        const image = [],
            tileSize = board[0].grid.length;
        for (let row = 0; row < size; row++)
            for (let y = 1; y < tileSize - 1; y++) {
                let line = '';
                for (let col = 0; col < size; col++)
                    line += board[row * size + col].grid[y].slice(1, -1);
                image.push(line);
            }
        const monster = [
            '                  # ',
            '#    ##    ##    ###',
            ' #  #  #  #  #  #   '
        ];
        const marks = monster.flatMap((line, y) =>
            [...line].flatMap((cell, x) => (cell === '#' ? [[x, y]] : []))
        );
        const hashes = image.join('').split('#').length - 1;
        let largest = 0;
        for (const grid of orientations(image)) {
            const covered = new Set();
            for (let y = 0; y <= grid.length - monster.length; y++)
                for (let x = 0; x <= grid[0].length - monster[0].length; x++) {
                    if (marks.every(([dx, dy]) => grid[y + dy][x + dx] === '#'))
                        for (const [dx, dy] of marks)
                            covered.add(x + dx + ',' + (y + dy));
                }
            largest = Math.max(largest, covered.size);
        }
        return hashes - largest;
    }

    registerSolver(2020, 20, 1, function(input) {
        return corners(input);
    });

    registerSolver(2020, 20, 2, function(input) {
        return roughness(input);
    });
})();
