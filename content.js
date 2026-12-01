console.log("Advent of Code Solver extension loaded.");

const match = window.location.pathname.match(
    /^\/(\d{4})\/day\/(\d+)\/?$/
);

const puzzle = document.querySelector("article.day-desc");
const loggedIn = document.querySelector("header .user") !== null;

if (match && puzzle) {
    if (!loggedIn) {
        console.log("The user is not logged in.");
    } else {
        const year = Number(match[1]);
        const day = Number(match[2]);

        const part = Number(
            document.querySelector('input[name="level"]')?.value
        ) || null;

        const completed = part === null &&
            document.querySelector(".day-success") !== null;

        if (completed) {
            console.log("Both puzzle parts have already been solved.");
        } else {
            console.log("Puzzle detected:", {
                year,
                day,
                part
            });
        }
    }
} else {
    console.log("No puzzle detected on the current page.");
}