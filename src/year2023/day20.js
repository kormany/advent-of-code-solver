(() => {
    function parse(input) {
        const modules = new Map();
        for (const line of input.trim().split(/\r?\n/)) {
            const [label, targets] = line.split(' -> ');
            const type = label[0],
                name = type === '%' || type === '&' ? label.slice(1) : label;
            modules.set(name, {
                type,
                targets: targets.split(', '),
                on: false,
                memory: new Map()
            });
        }
        for (const [name, module] of modules)
            for (const target of module.targets) {
                if (modules.get(target)?.type === '&')
                    modules.get(target).memory.set(name, false);
            }
        return modules;
    }

    function press(modules, observe) {
        const queue = [['button', 'broadcaster', false]];
        for (let i = 0; i < queue.length; i++) {
            const [from, to, high] = queue[i];
            observe(from, to, high);
            const module = modules.get(to);
            if (!module) continue;
            let output = high;
            if (module.type === '%') {
                if (high) continue;
                module.on = !module.on;
                output = module.on;
            } else if (module.type === '&') {
                module.memory.set(from, high);
                output = ![...module.memory.values()].every(Boolean);
            }
            for (const target of module.targets)
                queue.push([to, target, output]);
        }
    }

    function gcd(a, b) {
        return b ? gcd(b, a % b) : a;
    }

    function mod(a, b) {
        return ((a % b) + b) % b;
    }

    function inverse(a, b) {
        let x = 1n,
            y = 0n;
        while (b) {
            const q = a / b;
            [a, b] = [b, a % b];
            [x, y] = [y, x - q * y];
        }
        return x;
    }

    registerSolver(2023, 20, 1, function(input) {
        const modules = parse(input);
        let low = 0,
            high = 0;
        for (let i = 0; i < 1000; i++)
            press(modules, (_, __, pulse) => {
                if (pulse) high++;
                else low++;
            });
        return low * high;
    });

    registerSolver(2023, 20, 2, function(input) {
        const modules = parse(input);
        const parents = [...modules].filter(([, m]) =>
            m.targets.includes('rx')
        );
        if (!parents.length) throw new Error('Missing rx module.');
        const [parent, module] = parents[0];
        const hits = new Map([...module.memory.keys()].map(name => [name, []]));
        const seen = new Set();
        for (let step = 1; ; step++) {
            const state = JSON.stringify(
                [...modules.values()].map(m => [m.on, [...m.memory.values()]])
            );
            if (seen.has(state))
                throw new Error('rx never receives a low pulse.');
            seen.add(state);
            let received = false;
            press(modules, (from, to, high) => {
                if (to === 'rx' && !high) received = true;
                if (
                    to === parent &&
                    high &&
                    hits.has(from) &&
                    hits.get(from).at(-1) !== step
                )
                    hits.get(from).push(step);
            });
            if (received) return step;
            if (parents.length !== 1 || module.type !== '&' || !hits.size)
                continue;
            if (
                ![...hits.values()].every(
                    h =>
                        h.length >= 4 &&
                        h.at(-1) - h.at(-2) === h.at(-2) - h.at(-3) &&
                        h.at(-2) - h.at(-3) === h.at(-3) - h.at(-4)
                )
            )
                continue;
            let result = 0n,
                period = 1n;
            for (const h of hits.values()) {
                const p = BigInt(h.at(-1) - h.at(-2)),
                    r = BigInt(h.at(-1)) % p,
                    g = gcd(period, p);
                if ((r - result) % g)
                    throw new Error('Incompatible branch periods.');
                const factor = mod(
                    ((r - result) / g) * inverse(period / g, p / g),
                    p / g
                );
                result += period * factor;
                period = (period / g) * p;
                result = mod(result, period);
            }
            const minimum = BigInt(step + 1);
            return String(
                result >= minimum
                    ? result
                    : result +
                          ((minimum - result + period - 1n) / period) * period
            );
        }
    });
})();
