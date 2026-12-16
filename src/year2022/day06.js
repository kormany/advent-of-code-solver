(() => {
    function marker(input, size) {
        const stream = input.trim();
        for (let end = size; end <= stream.length; end++) {
            if (new Set(stream.slice(end - size, end)).size === size)
                return end;
        }
        throw new Error('No marker found');
    }

    registerSolver(2022, 6, 1, function(input) {
        return marker(input, 4);
    });

    registerSolver(2022, 6, 2, function(input) {
        return marker(input, 14);
    });
})();
