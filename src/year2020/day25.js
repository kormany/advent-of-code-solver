(() => {
    const modulus = 20201227;

    function encryption(input) {
        const [card, door] = input.trim().split(/\s+/).map(Number);
        let value = 1,
            loops = 0;
        while (value !== card && loops < modulus) {
            value = (value * 7) % modulus;
            loops++;
        }
        if (value !== card) throw new Error('Loop size not found.');
        let key = 1;
        for (let i = 0; i < loops; i++) key = (key * door) % modulus;
        return key;
    }

    registerSolver(2020, 25, 1, function(input) {
        return encryption(input);
    });
})();
