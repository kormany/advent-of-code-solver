const solvers = new Map();

function registerSolver(year, day, part, solver) {
    const key = `${year}_${day}_${part}`;

    solvers.set(key, solver);
}

function getSolver(year, day, part) {
    const key = `${year}_${day}_${part}`;

    return solvers.get(key) ?? null;
}