(() => {
    const required = ['byr', 'iyr', 'eyr', 'hgt', 'hcl', 'ecl', 'pid'];

    function passports(input) {
        return input
            .trim()
            .split(/\r?\n\s*\r?\n/)
            .map(block =>
                Object.fromEntries(
                    block.split(/\s+/).map(field => field.split(':'))
                )
            );
    }

    function hasFields(passport) {
        return required.every(key => key in passport);
    }

    function year(value, min, max) {
        return (
            /^\d{4}$/.test(value) &&
            Number(value) >= min &&
            Number(value) <= max
        );
    }

    function valid(p) {
        if (!hasFields(p)) return false;
        const height = p.hgt.match(/^(\d+)(cm|in)$/);
        return (
            year(p.byr, 1920, 2002) &&
            year(p.iyr, 2010, 2020) &&
            year(p.eyr, 2020, 2030) &&
            height !== null &&
            (height[2] === 'cm'
                ? +height[1] >= 150 && +height[1] <= 193
                : +height[1] >= 59 && +height[1] <= 76) &&
            /^#[0-9a-f]{6}$/.test(p.hcl) &&
            /^(amb|blu|brn|gry|grn|hzl|oth)$/.test(p.ecl) &&
            /^\d{9}$/.test(p.pid)
        );
    }

    registerSolver(2020, 4, 1, function(input) {
        return passports(input).filter(hasFields).length;
    });

    registerSolver(2020, 4, 2, function(input) {
        return passports(input).filter(valid).length;
    });
})();
