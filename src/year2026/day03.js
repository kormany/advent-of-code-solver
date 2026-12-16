registerSolver(2026, 3, 1, function(input) {
    input = input
        .trim()
        .split(/\r?\n/)
        .map(line => line.split(''));
    let sumSquares = 0;

    for (let i = 0; i < input.length - 1; i++) {
        for (let j = 0; j < input[0].length - 1; j++) {
            if (input[i][j] === '#') {
                for (
                    let k = 1;
                    j + k < input[0].length && i + k < input.length;
                    k++
                ) {
                    if (
                        input[i][j + k] === '#' &&
                        input[i + k][j] === '#' &&
                        input[i + k][j + k] === '#'
                    )
                        sumSquares += 1;
                }
            }
        }
    }

    return sumSquares;
});

registerSolver(2026, 3, 2, function(input) {
    input = input
        .trim()
        .split(/\r?\n/)
        .map(line => line.split(''));
    let sumSquares = 0;

    for (let i = 0; i < input.length - 1; i++) {
        for (let j = 0; j < input[0].length - 1; j++) {
            if (input[i][j] === '#') {
                const limit = Math.min(input.length - i, input[0].length);

                for (let k = 1; k < limit; k++) {
                    const min = Math.max(0, j + k - input[0].length + 1);
                    const max = Math.min(k - 1, j);

                    for (let l = min; l <= max; l++) {
                        if (
                            input[i + l][j + k - l] === '#' &&
                            input[i + k - l][j - l] === '#' &&
                            input[i + k][j + k - 2 * l] === '#'
                        )
                            sumSquares++;
                    }
                }
            }
        }
    }

    return sumSquares;
});
