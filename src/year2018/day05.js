(() => {
    function react(polymer) {
        const stack = [];
        for (const unit of polymer) {
            const previous = stack.at(-1);
            if (
                previous &&
                previous !== unit &&
                previous.toLowerCase() === unit.toLowerCase()
            )
                stack.pop();
            else stack.push(unit);
        }
        return stack.length;
    }

    registerSolver(2018, 5, 1, function(input) {
        return react(input.trim());
    });

    registerSolver(2018, 5, 2, function(input) {
        return Math.min(
            ...[...'abcdefghijklmnopqrstuvwxyz'].map(c =>
                react(input.trim().replace(new RegExp(c, 'gi'), ''))
            )
        );
    });
})();
