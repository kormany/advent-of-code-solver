(() => {
    function earliest(input) {
        const [time, schedule] = input.trim().split(/\r?\n/);
        let bestWait = Infinity,
            bestBus = 0;
        for (const bus of schedule
            .split(',')
            .filter(x => x !== 'x')
            .map(Number)) {
            const wait = (bus - (Number(time) % bus)) % bus;
            if (wait < bestWait) {
                bestWait = wait;
                bestBus = bus;
            }
        }
        return bestWait * bestBus;
    }

    function synchronized(input) {
        const schedule = input.trim().split(/\r?\n/)[1].split(',');
        let time = 0n,
            step = 1n;

        function gcd(a, b) {
            while (b) [a, b] = [b, a % b];
            return a;
        }

        for (let i = 0; i < schedule.length; i++) {
            if (schedule[i] === 'x') continue;
            const bus = BigInt(schedule[i]),
                offset = BigInt(i),
                divisor = gcd(step, bus);
            if ((time + offset) % divisor !== 0n)
                throw new Error('Incompatible bus schedule.');
            while ((time + offset) % bus !== 0n) time += step;
            step = (step / divisor) * bus;
        }
        return time.toString();
    }

    registerSolver(2020, 13, 1, function(input) {
        return earliest(input);
    });

    registerSolver(2020, 13, 2, function(input) {
        return synchronized(input);
    });
})();
