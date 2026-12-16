(() => {
    function scramble(input, password) {
        let letters = [...password];

        function rotate(amount) {
            amount =
                ((amount % letters.length) + letters.length) % letters.length;
            letters = letters
                .slice(letters.length - amount)
                .concat(letters.slice(0, letters.length - amount));
        }

        for (const line of input.trim().split(/\r?\n/)) {
            const words = line.split(' ');
            if (line.startsWith('swap position')) {
                const a = +words[2],
                    b = +words[5];
                [letters[a], letters[b]] = [letters[b], letters[a]];
            } else if (line.startsWith('swap letter')) {
                const a = letters.indexOf(words[2]),
                    b = letters.indexOf(words[5]);
                [letters[a], letters[b]] = [letters[b], letters[a]];
            } else if (line.startsWith('rotate based')) {
                const index = letters.indexOf(words[6]);
                rotate(1 + index + Number(index >= 4));
            } else if (line.startsWith('rotate')) {
                rotate(+words[2] * (words[1] === 'left' ? -1 : 1));
            } else if (line.startsWith('reverse')) {
                const a = +words[2],
                    b = +words[4];
                letters.splice(
                    a,
                    b - a + 1,
                    ...letters.slice(a, b + 1).reverse()
                );
            } else if (line.startsWith('move')) {
                const [letter] = letters.splice(+words[2], 1);
                letters.splice(+words[5], 0, letter);
            }
        }
        return letters.join('');
    }

    registerSolver(2016, 21, 1, function(input) {
        return scramble(input, 'abcdefgh');
    });

    registerSolver(2016, 21, 2, function(input) {
        function find(prefix, remaining) {
            if (!remaining.length)
                return scramble(input, prefix) === 'fbgdceah' ? prefix : null;
            for (const letter of remaining) {
                const result = find(
                    prefix + letter,
                    remaining.replace(letter, '')
                );
                if (result !== null) return result;
            }
            return null;
        }

        const result = find('', 'abcdefgh');
        if (result === null) throw new Error('No original password found.');
        return result;
    });
})();
