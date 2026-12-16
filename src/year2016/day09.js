(() => {
    function lengthOf(text, recursive) {
        let length = 0;
        let index = 0;
        while (index < text.length) {
            if (text[index] !== '(') {
                length++;
                index++;
                continue;
            }
            const end = text.indexOf(')', index);
            const [size, repeats] = text
                .slice(index + 1, end)
                .split('x')
                .map(Number);
            const start = end + 1;
            length +=
                repeats *
                (recursive
                    ? lengthOf(text.slice(start, start + size), true)
                    : size);
            index = start + size;
        }
        return length;
    }

    registerSolver(2016, 9, 1, function(input) {
        return lengthOf(input.trim(), false);
    });

    registerSolver(2016, 9, 2, function(input) {
        return lengthOf(input.trim(), true);
    });
})();
