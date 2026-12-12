(() => {
    function increment(password) {
        const letters = password.split('');
        for (let i = letters.length - 1; i >= 0; i--) {
            if (letters[i] === 'z') letters[i] = 'a';
            else {
                letters[i] = String.fromCharCode(letters[i].charCodeAt(0) + 1);
                break;
            }
        }
        return letters.join('');
    }

    function valid(password) {
        if (/[iol]/.test(password)) return false;
        let straight = false;
        for (let i = 0; i < password.length - 2; i++) {
            const a = password.charCodeAt(i);
            if (password.charCodeAt(i + 1) === a + 1 &&
                password.charCodeAt(i + 2) === a + 2)
                straight = true;
        }
        const pairs = new Set(
            (password.match(/(.)\1/g) || []).map(pair => pair[0])
        );
        return straight && pairs.size >= 2;
    }

    function nextPassword(password) {
        do {
            password = increment(password);
        } while (!valid(password));
        return password;
    }

    registerSolver(2015, 11, 1, function(input) {
        return nextPassword(input.trim());
    });

    registerSolver(2015, 11, 2, function(input) {
        return nextPassword(nextPassword(input.trim()));
    });
})();
