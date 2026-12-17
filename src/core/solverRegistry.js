const solvers = new Map();

export function registerSolver(year, day, part, solver) {
    const key = `${year}_${day}_${part}`;

    solvers.set(key, solver);
}

export function getSolver(year, day, part) {
    const key = `${year}_${day}_${part}`;

    return solvers.get(key) ?? null;
}
