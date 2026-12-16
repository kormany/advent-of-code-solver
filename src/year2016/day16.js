(() => {
    function checksum(input, length) {
        const data = new Uint8Array(length);
        const seed = input.trim();
        for (let i = 0; i < Math.min(seed.length, length); i++)
            data[i] = Number(seed[i]);
        let size = Math.min(seed.length, length);
        while (size < length) {
            data[size] = 0;
            for (let i = 0; i < size && size + 1 + i < length; i++)
                data[size + 1 + i] = 1 - data[size - 1 - i];
            size = Math.min(length, 2 * size + 1);
        }
        while (size % 2 === 0) {
            for (let i = 0; i < size / 2; i++)
                data[i] = Number(data[2 * i] === data[2 * i + 1]);
            size /= 2;
        }
        return Array.from(data.subarray(0, size)).join('');
    }

    registerSolver(2016, 16, 1, function(input) {
        return checksum(input, 272);
    });

    registerSolver(2016, 16, 2, function(input) {
        return checksum(input, 35651584);
    });
})();
