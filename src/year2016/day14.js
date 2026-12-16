(() => {
    const shifts = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21];

    const constants = Array.from(
        { length: 64 },
        (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 2 ** 32) | 0
    );

    const hex = Array.from({ length: 256 }, (_, value) =>
        value.toString(16).padStart(2, '0')
    );

    const singleBlock = new Int32Array(16);

    function md5(text) {
        const size = Math.ceil((text.length + 9) / 64) * 16;
        const words = size === 16 ? singleBlock : new Int32Array(size);

        words.fill(0);

        for (let i = 0; i < text.length; i++) {
            words[i >>> 2] |= text.charCodeAt(i) << ((i & 3) * 8);
        }

        words[text.length >>> 2] |= 128 << ((text.length & 3) * 8);
        words[size - 2] = text.length * 8;

        let a0 = 0x67452301;
        let b0 = 0xefcdab89;
        let c0 = 0x98badcfe;
        let d0 = 0x10325476;

        for (let offset = 0; offset < size; offset += 16) {
            let a = a0;
            let b = b0;
            let c = c0;
            let d = d0;

            for (let i = 0; i < 64; i++) {
                let f, g;

                if (i < 16) {
                    f = (b & c) | (~b & d);
                    g = i;
                } else if (i < 32) {
                    f = (d & b) | (~d & c);
                    g = (5 * i + 1) % 16;
                } else if (i < 48) {
                    f = b ^ c ^ d;
                    g = (3 * i + 5) % 16;
                } else {
                    f = c ^ (b | ~d);
                    g = (7 * i) % 16;
                }

                const sum = (a + f + constants[i] + words[offset + g]) | 0;
                const shift = shifts[Math.floor(i / 16) * 4 + (i % 4)];

                const rotated = (sum << shift) | (sum >>> (32 - shift));

                const oldD = d;

                d = c;
                c = b;
                b = (b + rotated) | 0;
                a = oldD;
            }

            a0 = (a0 + a) | 0;
            b0 = (b0 + b) | 0;
            c0 = (c0 + c) | 0;
            d0 = (d0 + d) | 0;
        }

        function wordHex(word) {
            return (
                hex[word & 255] +
                hex[(word >>> 8) & 255] +
                hex[(word >>> 16) & 255] +
                hex[word >>> 24]
            );
        }

        return wordHex(a0) + wordHex(b0) + wordHex(c0) + wordHex(d0);
    }

    async function findKey(input, rounds) {
        const salt = input.trim();
        const hashes = [];

        let lastYield = performance.now();

        function getHash(index) {
            if (hashes[index] === undefined) {
                let hash = md5(salt + index);

                for (let round = 1; round < rounds; round++) {
                    hash = md5(hash);
                }

                hashes[index] = hash;
            }

            return hashes[index];
        }

        let keys = 0;

        for (let index = 0; ; index++) {
            const triple = getHash(index).match(/(.)\1\1/);

            if (triple) {
                const quintuple = triple[1].repeat(5);

                for (let next = index + 1; next <= index + 1000; next++) {
                    if (getHash(next).includes(quintuple)) {
                        if (++keys === 64) {
                            return index;
                        }

                        break;
                    }

                    if (rounds > 1 && performance.now() - lastYield >= 50) {
                        await new Promise(resolve => setTimeout(resolve, 0));

                        lastYield = performance.now();
                    }
                }
            }

            if (rounds > 1 && performance.now() - lastYield >= 50) {
                await new Promise(resolve => setTimeout(resolve, 0));

                lastYield = performance.now();
            }
        }
    }

    registerSolver(2016, 14, 1, function(input) {
        return findKey(input, 1);
    });

    registerSolver(2016, 14, 2, function(input) {
        return findKey(input, 2017);
    });
})();
