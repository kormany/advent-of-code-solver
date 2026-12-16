(() => {
    function solve(input, part) {
        const bits = [...input.trim()]
            .map(ch => parseInt(ch, 16).toString(2).padStart(4, '0'))
            .join('');
        let pos = 0,
            versions = 0;

        function read(n) {
            const value = parseInt(bits.slice(pos, pos + n), 2);
            pos += n;
            return value;
        }

        function packet() {
            versions += read(3);
            const type = read(3);
            if (type === 4) {
                let value = 0n,
                    more;
                do {
                    more = read(1);
                    value = value * 16n + BigInt(read(4));
                } while (more);
                return value;
            }
            const values = [];
            if (read(1) === 0) {
                const length = read(15),
                    end = pos + length;
                while (pos < end) values.push(packet());
            } else {
                const count = read(11);
                for (let i = 0; i < count; i++) values.push(packet());
            }
            switch (type) {
                case 0:
                    return values.reduce((a, b) => a + b, 0n);
                case 1:
                    return values.reduce((a, b) => a * b, 1n);
                case 2:
                    return values.reduce((a, b) => (a < b ? a : b));
                case 3:
                    return values.reduce((a, b) => (a > b ? a : b));
                case 5:
                    return BigInt(values[0] > values[1]);
                case 6:
                    return BigInt(values[0] < values[1]);
                case 7:
                    return BigInt(values[0] === values[1]);
            }
        }

        const value = packet();
        return part === 1 ? versions : value.toString();
    }

    registerSolver(2021, 16, 1, function(input) {
        return solve(input, 1);
    });

    registerSolver(2021, 16, 2, function(input) {
        return solve(input, 2);
    });
})();
