(() => {

    const shifts = [7,12,17,22, 5,9,14,20, 4,11,16,23, 6,10,15,21];
    const constants = Array.from({length:64}, (_, i) => Math.floor(Math.abs(Math.sin(i+1))*2**32) | 0);
    const hex = Array.from({length:256}, (_, value) => value.toString(16).padStart(2, '0'));
    const singleBlock = new Int32Array(16);
    function md5(text) {
        const size = Math.ceil((text.length + 9) / 64) * 16;
        const words = size === 16 ? singleBlock : new Int32Array(size);
        words.fill(0);
        // Advent of Code keys and hexadecimal hashes contain only ASCII characters.
        for (let i = 0; i < text.length; i++) words[i >>> 2] |= text.charCodeAt(i) << ((i & 3) * 8);
        words[text.length >>> 2] |= 128 << ((text.length & 3) * 8);
        words[size - 2] = text.length * 8;
        let a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
        for (let offset = 0; offset < size; offset += 16) {
            let a = a0, b = b0, c = c0, d = d0;
            for (let i = 0; i < 64; i++) {
                let f, g;
                if (i < 16) { f = (b & c) | (~b & d); g = i; }
                else if (i < 32) { f = (d & b) | (~d & c); g = (5*i+1)%16; }
                else if (i < 48) { f = b ^ c ^ d; g = (3*i+5)%16; }
                else { f = c ^ (b | ~d); g = (7*i)%16; }
                const sum = (a + f + constants[i] + words[offset + g]) | 0;
                const shift = shifts[Math.floor(i/16)*4 + i%4];
                const rotated = (sum << shift) | (sum >>> (32-shift));
                const oldD = d;
                d = c; c = b; b = (b+rotated)|0; a = oldD;
            }
            a0 = (a0+a)|0; b0 = (b0+b)|0; c0 = (c0+c)|0; d0 = (d0+d)|0;
        }
        function wordHex(word) { return hex[word & 255] + hex[(word >>> 8) & 255] + hex[(word >>> 16) & 255] + hex[word >>> 24]; }
        return wordHex(a0) + wordHex(b0) + wordHex(c0) + wordHex(d0);
    }
    async function findKey(input, rounds) {
        const salt = input.trim();
        const hashes = [];
        const startTime = performance.now();

        const prefix = `[2016 Day 14 Part ${rounds === 1 ? 1 : 2}]`;

        console.log(`${prefix} Starting key search (${rounds} hashing rounds).`);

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
            if (index % 100 === 0) {
                const elapsed = ((performance.now() - startTime) / 1000).toFixed(2);

                console.log(
                    `${prefix} Index: ${index} | Keys: ${keys}/64 | ` +
                    `Cached hashes: ${hashes.length} | Elapsed: ${elapsed}s`
                );
            }

            const triple = getHash(index).match(/(.)\1\1/);

            if (triple) {
                const quintuple = triple[1].repeat(5);

                for (let next = index + 1; next <= index + 1000; next++) {
                    if (getHash(next).includes(quintuple)) {
                        keys++;

                        console.log(
                            `${prefix} Key ${keys}/64 found at index ${index}.`
                        );

                        if (keys === 64) {
                            const elapsed = ((performance.now() - startTime) / 1000).toFixed(2);

                            console.log(
                                `${prefix} Search completed. Answer: ${index} | ` +
                                `Elapsed: ${elapsed}s`
                            );

                            return index;
                        }

                        break;
                    }

                    if (next % 64 === 0) {
                        await new Promise(resolve => setTimeout(resolve, 0));
                    }
                }
            }

            if (index % 128 === 0) {
                await new Promise(resolve => setTimeout(resolve, 0));
            }
        }
    }
    registerSolver(2016, 14, 1, input => findKey(input, 1));
    registerSolver(2016, 14, 2, input => findKey(input, 2017));
})();
