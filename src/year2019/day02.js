(() => {
    class Intcode {
        constructor(input) {
            this.memory =
                typeof input === 'string'
                    ? input.trim().split(',').map(Number)
                    : [...input];
            this.pointer = 0;
            this.base = 0;
            this.input = [];
            this.halted = false;
        }
        get(address) {
            return this.memory[address] ?? 0;
        }
        clone() {
            const copy = new Intcode([]);
            copy.memory = this.memory.slice();
            copy.pointer = this.pointer;
            copy.base = this.base;
            copy.input = [...this.input];
            copy.halted = this.halted;
            return copy;
        }
        run() {
            while (!this.halted) {
                const instruction = this.get(this.pointer);
                const opcode = instruction % 100;
                const mode = n => Math.floor(instruction / 10 ** (n + 1)) % 10;
                const address = n =>
                    this.get(this.pointer + n) +
                    (mode(n) === 2 ? this.base : 0);
                const read = n =>
                    mode(n) === 1
                        ? this.get(this.pointer + n)
                        : this.get(address(n));
                const write = (n, value) => {
                    this.memory[address(n)] = value;
                };
                if (opcode === 99) {
                    this.halted = true;
                    break;
                }
                switch (opcode) {
                    case 1:
                        write(3, read(1) + read(2));
                        this.pointer += 4;
                        break;
                    case 2:
                        write(3, read(1) * read(2));
                        this.pointer += 4;
                        break;
                    case 3:
                        if (!this.input.length) return undefined;
                        write(1, this.input.shift());
                        this.pointer += 2;
                        break;
                    case 4: {
                        const output = read(1);
                        this.pointer += 2;
                        return output;
                    }
                    case 5:
                        this.pointer =
                            read(1) !== 0 ? read(2) : this.pointer + 3;
                        break;
                    case 6:
                        this.pointer =
                            read(1) === 0 ? read(2) : this.pointer + 3;
                        break;
                    case 7:
                        write(3, Number(read(1) < read(2)));
                        this.pointer += 4;
                        break;
                    case 8:
                        write(3, Number(read(1) === read(2)));
                        this.pointer += 4;
                        break;
                    case 9:
                        this.base += read(1);
                        this.pointer += 2;
                        break;
                    default:
                        throw new Error(`Unknown Intcode opcode: ${opcode}`);
                }
            }
            return undefined;
        }
        drain() {
            const outputs = [];
            for (let value; (value = this.run()) !== undefined;)
                outputs.push(value);
            return outputs;
        }
        command(text) {
            this.input.push(
                ...Array.from(text + '\n', char => char.charCodeAt(0))
            );
            return this.drain();
        }
    }
    globalThis.Aoc2019Intcode = Intcode;

    function execute(input, noun, verb) {
        const computer = new Intcode(input);
        computer.memory[1] = noun;
        computer.memory[2] = verb;
        computer.drain();
        return computer.get(0);
    }

    function part1(input) {
        return execute(input, 12, 2);
    }

    function part2(input) {
        for (let noun = 0; noun < 100; noun++) {
            for (let verb = 0; verb < 100; verb++) {
                if (execute(input, noun, verb) === 19690720)
                    return 100 * noun + verb;
            }
        }
        throw new Error('No noun and verb found.');
    }

    registerSolver(2019, 2, 1, function(input) {
        return part1(input);
    });

    registerSolver(2019, 2, 2, function(input) {
        return part2(input);
    });
})();
