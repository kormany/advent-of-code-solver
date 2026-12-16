(() => {
    function solve(input, part) {
        const rows = input.trim().split(/\s+/);
        const width = rows[0].length;

        function common(list, column) {
            return list.filter(row => row[column] === '1').length * 2 >=
                list.length
                ? '1'
                : '0';
        }

        if (part === 1) {
            const gamma = Array.from({ length: width }, (_, i) =>
                common(rows, i)
            ).join('');
            return (
                parseInt(gamma, 2) *
                parseInt(
                    [...gamma].map(bit => (bit === '1' ? '0' : '1')).join(''),
                    2
                )
            );
        }

        function rating(oxygen) {
            let list = rows.slice();
            for (let i = 0; i < width && list.length > 1; i++) {
                const bit = common(list, i);
                const wanted = oxygen ? bit : bit === '1' ? '0' : '1';
                const next = list.filter(row => row[i] === wanted);
                if (next.length) list = next;
            }
            return parseInt(list[0], 2);
        }

        return rating(true) * rating(false);
    }

    registerSolver(2021, 3, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2021, 3, 2, function(input) {
        return solve(input, 2);
    });
})();
