registerSolver(2026, 1, 1, function (input) {
    const ids = new Map();
    input = input.trim().split(/\r?\n/).map(Number);

    for (const id of input) {
        ids.set(id, (ids.get(id) ?? 0) + 1);
    }

    let first = [null, -Infinity];
    let second = [null, -Infinity];
    let third = [null, -Infinity];

    for (const [key, value] of ids) {
        if (value > first[1]) {
            third = second;
            second = first;
            first = [key, value];
        } else if (value > second[1]) {
            third = second;
            second = [key, value];
        } else if (value > third[1]) {
            third = [key, value];
        }
    }

    return first[0] * second[0] * third[0];
});

registerSolver(2026, 1, 2, function (input) {
    const ids = new Map();
    input = input.trim().split(/\r?\n/).map(Number);
    
    for (const id of input) {
        ids.set(id, (ids.get(id) ?? 0) + 1);
    }

    let first = [null, Infinity];
    let second = [null, Infinity];
    let third = [null, Infinity];

    for (const [key, value] of ids) {
        if (value < first[1]) {
            third = second;
            second = first;
            first = [key, value];
        } else if (value < second[1]) {
            third = second;
            second = [key, value];
        } else if (value < third[1]) {
            third = [key, value];
        }
    }

    return first[0] * second[0] * third[0];
});