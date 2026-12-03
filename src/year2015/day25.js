// Advent of Code 2015 - Day 25
// https://adventofcode.com/2015/day/25

registerSolver(2015, 25, 1, function(input) {
    const [, rowText, columnText] = input.match(/row (\d+), column (\d+)/);
    const row = Number(rowText), column = Number(columnText);
    const diagonal = row + column - 1;
    const index = diagonal * (diagonal - 1) / 2 + column;
    let code = 20151125;
    for (let i = 1; i < index; i++) code = (code * 252533) % 33554393;
    return code;
});
