import { decodeRegistration } from './ocr.js';

function layers(input) {
    return input.trim().match(/.{150}/g);
}

export function part1(input) {
    const count = (layer, digit) =>
        [...layer].filter(pixel => pixel === digit).length;
    const best = layers(input).sort(
        (a, b) => count(a, '0') - count(b, '0')
    )[0];
    return count(best, '1') * count(best, '2');
}

export function part2(input) {
    const image = layers(input);
    const pixels = Array.from({ length: 150 }, (_, i) =>
        image.map(layer => layer[i]).find(pixel => pixel !== '2')
    );
    const rows = Array.from({ length: 6 }, (_, y) =>
        pixels
            .slice(y * 25, y * 25 + 25)
            .map(pixel => (pixel === '1' ? '#' : '.'))
            .join('')
    );
    return decodeRegistration(rows);
}
