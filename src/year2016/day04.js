(() => {
    function rooms(input) {
        return input
            .trim()
            .split(/\r?\n/)
            .map(line => {
                const [, name, id, checksum] = line.match(
                    /^([a-z-]+)-(\d+)\[([a-z]+)\]$/
                );
                const counts = new Map();
                for (const char of name.replaceAll('-', ''))
                    counts.set(char, (counts.get(char) || 0) + 1);
                const expected = [...counts]
                    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
                    .slice(0, 5)
                    .map(x => x[0])
                    .join('');
                return { name, id: Number(id), valid: expected === checksum };
            })
            .filter(room => room.valid);
    }

    registerSolver(2016, 4, 1, function(input) {
        return rooms(input).reduce((sum, room) => sum + room.id, 0);
    });

    registerSolver(2016, 4, 2, function(input) {
        for (const room of rooms(input)) {
            const name = [...room.name]
                .map(c =>
                    c === '-'
                        ? ' '
                        : String.fromCharCode(
                              97 + ((c.charCodeAt(0) - 97 + room.id) % 26)
                          )
                )
                .join('');
            if (name === 'northpole object storage') return room.id;
        }
        throw new Error('Target room not found');
    });
})();
