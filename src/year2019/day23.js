(() => {
    function network(input, repeatedNat) {
        const program = input.trim().split(',').map(Number);
        const computers = Array.from({ length: 50 }, (_, address) => {
            const c = new Aoc2019Intcode(program);
            c.input.push(address);
            return c;
        });
        let nat = null,
            lastY;
        while (true) {
            let active = false;
            for (const computer of computers) {
                if (computer.input.length) active = true;
                else computer.input.push(-1);
                const output = computer.drain();
                if (output.length) active = true;
                for (let i = 0; i < output.length; i += 3) {
                    const [address, x, y] = output.slice(i, i + 3);
                    if (address === 255) {
                        if (!repeatedNat) return y;
                        nat = [x, y];
                    } else computers[address].input.push(x, y);
                }
            }
            if (!active && nat && computers.every(c => c.input.length === 0)) {
                if (nat[1] === lastY) return lastY;
                computers[0].input.push(...nat);
                lastY = nat[1];
            }
        }
    }

    const part1 = input => network(input, false);
    const part2 = input => network(input, true);

    registerSolver(2019, 23, 1, function(input) {
        return part1(input);
    });

    registerSolver(2019, 23, 2, function(input) {
        return part2(input);
    });
})();
