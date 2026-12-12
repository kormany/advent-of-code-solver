registerSolver(2026, 3, 1, function (input) {
    input = input.trim().split(/\r?\n/).map(line => line.split(""));
    let sumSquares = 0;
    for (let i = 0; i < input.length - 1; i++) {
        for (let j = 0; j < input[0].length - 1; j++) {
            if (input[i][j] === "#") {
                for (let k = 1; j + k < input[0].length 
                    && i + k < input.length; k++) {
                    if (input[i][j + k] === "#" 
                        && input[i + k][j] === "#"
                        && input[i + k][j + k] === "#")
                        sumSquares += 1;
                }
            }
        }
    }
    return sumSquares;
});

registerSolver(2026, 3, 2, function (input) {
    input = input.trim().split(/\r?\n/).map(line => line.split(""));
    let sumSquares = 0;
    for (let i = 0; i < input.length - 1; i++) {
        for (let j = 0; j < input[0].length - 1; j++) {
            if (input[i][j] === "#") {
                for (let k = 0; i + 2 * k <= input.length; k++) {
                    for (let l = 1; j + l < input[0].length 
                    && i + k < input.length; k++) {
                    if (input[i][j + l] === "#" 
                        && input[i + l][j] === "#"
                        && input[i + l][j + l] === "#")
                        sumSquares += 1;
                    }
                }
            }
        }
    }
    return sumSquares;
});