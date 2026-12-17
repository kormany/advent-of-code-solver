export function detectPuzzle() {
    const match = window.location.pathname.match(
        /^\/(\d{4})\/day\/(\d+)\/?$/
    );

    const puzzle = document.querySelector("article.day-desc");

    if (!match || !puzzle) {
        return null;
    }

    const year = Number(match[1]);
    const day = Number(match[2]);

    const part = Number(
        document.querySelector('input[name="level"]')?.value
    ) || null;

    const completed = part === null &&
        document.querySelector(".day-success") !== null;

    return {
        year,
        day,
        part,
        completed
    };
}

export function getCurrentUser() {
    const userElement = document.querySelector("header .user");

    return userElement?.firstChild?.textContent?.trim() || null;
}
