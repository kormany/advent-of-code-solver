# Advent of Code Solver

A browser extension that automatically solves [Advent of Code](https://adventofcode.com/) puzzles using built-in JavaScript solutions. Its graphical user interface provides puzzle details, calculated answers, solver execution times, and status information. The extension is designed to help you compare results, debug your own implementations, and explore alternative approaches through the available source code.

## Table of Contents

- [Installation](#installation)
    - [Google Chrome (or other Chromium-based browsers)](#google-chrome-or-other-chromium-based-browsers)
    - [Mozilla Firefox](#mozilla-firefox)
- [Development](#development)
- [Solutions](#solutions)
- [Disclaimer](#disclaimer)
- [Privacy](#privacy)
- [License](#license)

## Installation

Clone or download this repository. Install Node.js and run these commands
from the project directory:

```sh
npm ci
npm run build
```

The build produces `dist/content.js` and `dist/popup.js`.

### Google Chrome (or other Chromium-based browsers)

1. Open the browser's extension management page (e.g., `chrome://extensions/` or `edge://extensions/`).
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select the project directory.

### Mozilla Firefox

1. Open `about:debugging`.
2. Select **This Firefox**.
3. Click **Load Temporary Add-on**.
4. Select the `manifest.json` file from the project directory.

**Note:** Temporary Firefox extensions are removed when the browser is restarted.

## Development

Each day's solutions live in `src/yearYYYY/dayDD.js`. Export `part1` and
`part2` as functions accepting the puzzle input. The final day's file may
export only `part1`.

```js
export function part1(input) {
    return input.trim().length;
}
```

The build discovers these files automatically and registers all exported
parts. No manifest changes are required when adding a solver.

Run `npm run build` after modifying source files, then reload the extension in
the browser. Run `npm test` to build and execute the automated integration
tests. The generated bundles and source maps in `dist/` are not committed.

## Solutions

| Year | Days |
|:---:|---|
| 2015 | [1](src/year2015/day01.js) [2](src/year2015/day02.js) [3](src/year2015/day03.js) [4](src/year2015/day04.js) [5](src/year2015/day05.js) [6](src/year2015/day06.js) [7](src/year2015/day07.js) [8](src/year2015/day08.js) [9](src/year2015/day09.js) [10](src/year2015/day10.js) [11](src/year2015/day11.js) [12](src/year2015/day12.js) [13](src/year2015/day13.js) [14](src/year2015/day14.js) [15](src/year2015/day15.js) [16](src/year2015/day16.js) [17](src/year2015/day17.js) [18](src/year2015/day18.js) [19](src/year2015/day19.js) [20](src/year2015/day20.js) [21](src/year2015/day21.js) [22](src/year2015/day22.js) [23](src/year2015/day23.js) [24](src/year2015/day24.js) [25](src/year2015/day25.js) |
| 2016 | [1](src/year2016/day01.js) [2](src/year2016/day02.js) [3](src/year2016/day03.js) [4](src/year2016/day04.js) [5](src/year2016/day05.js) [6](src/year2016/day06.js) [7](src/year2016/day07.js) [8](src/year2016/day08.js) [9](src/year2016/day09.js) [10](src/year2016/day10.js) [11](src/year2016/day11.js) [12](src/year2016/day12.js) [13](src/year2016/day13.js) [14](src/year2016/day14.js) [15](src/year2016/day15.js) [16](src/year2016/day16.js) [17](src/year2016/day17.js) [18](src/year2016/day18.js) [19](src/year2016/day19.js) [20](src/year2016/day20.js) [21](src/year2016/day21.js) [22](src/year2016/day22.js) [23](src/year2016/day23.js) [24](src/year2016/day24.js) [25](src/year2016/day25.js) |
| 2017 | [1](src/year2017/day01.js) [2](src/year2017/day02.js) [3](src/year2017/day03.js) [4](src/year2017/day04.js) [5](src/year2017/day05.js) [6](src/year2017/day06.js) [7](src/year2017/day07.js) [8](src/year2017/day08.js) [9](src/year2017/day09.js) [10](src/year2017/day10.js) [11](src/year2017/day11.js) [12](src/year2017/day12.js) [13](src/year2017/day13.js) [14](src/year2017/day14.js) [15](src/year2017/day15.js) [16](src/year2017/day16.js) [17](src/year2017/day17.js) [18](src/year2017/day18.js) [19](src/year2017/day19.js) [20](src/year2017/day20.js) [21](src/year2017/day21.js) [22](src/year2017/day22.js) [23](src/year2017/day23.js) [24](src/year2017/day24.js) [25](src/year2017/day25.js) |
| 2018 | [1](src/year2018/day01.js) [2](src/year2018/day02.js) [3](src/year2018/day03.js) [4](src/year2018/day04.js) [5](src/year2018/day05.js) [6](src/year2018/day06.js) [7](src/year2018/day07.js) [8](src/year2018/day08.js) [9](src/year2018/day09.js) [10](src/year2018/day10.js) [11](src/year2018/day11.js) [12](src/year2018/day12.js) [13](src/year2018/day13.js) [14](src/year2018/day14.js) [15](src/year2018/day15.js) [16](src/year2018/day16.js) [17](src/year2018/day17.js) [18](src/year2018/day18.js) [19](src/year2018/day19.js) [20](src/year2018/day20.js) [21](src/year2018/day21.js) [22](src/year2018/day22.js) [23](src/year2018/day23.js) [24](src/year2018/day24.js) [25](src/year2018/day25.js) |
| 2019 | [1](src/year2019/day01.js) [2](src/year2019/day02.js) [3](src/year2019/day03.js) [4](src/year2019/day04.js) [5](src/year2019/day05.js) [6](src/year2019/day06.js) [7](src/year2019/day07.js) [8](src/year2019/day08.js) [9](src/year2019/day09.js) [10](src/year2019/day10.js) [11](src/year2019/day11.js) [12](src/year2019/day12.js) [13](src/year2019/day13.js) [14](src/year2019/day14.js) [15](src/year2019/day15.js) [16](src/year2019/day16.js) [17](src/year2019/day17.js) [18](src/year2019/day18.js) [19](src/year2019/day19.js) [20](src/year2019/day20.js) [21](src/year2019/day21.js) [22](src/year2019/day22.js) [23](src/year2019/day23.js) [24](src/year2019/day24.js) [25](src/year2019/day25.js) |
| 2020 | [1](src/year2020/day01.js) [2](src/year2020/day02.js) [3](src/year2020/day03.js) [4](src/year2020/day04.js) [5](src/year2020/day05.js) [6](src/year2020/day06.js) [7](src/year2020/day07.js) [8](src/year2020/day08.js) [9](src/year2020/day09.js) [10](src/year2020/day10.js) [11](src/year2020/day11.js) [12](src/year2020/day12.js) [13](src/year2020/day13.js) [14](src/year2020/day14.js) [15](src/year2020/day15.js) [16](src/year2020/day16.js) [17](src/year2020/day17.js) [18](src/year2020/day18.js) [19](src/year2020/day19.js) [20](src/year2020/day20.js) [21](src/year2020/day21.js) [22](src/year2020/day22.js) [23](src/year2020/day23.js) [24](src/year2020/day24.js) [25](src/year2020/day25.js) |
| 2021 | [1](src/year2021/day01.js) [2](src/year2021/day02.js) [3](src/year2021/day03.js) [4](src/year2021/day04.js) [5](src/year2021/day05.js) [6](src/year2021/day06.js) [7](src/year2021/day07.js) [8](src/year2021/day08.js) [9](src/year2021/day09.js) [10](src/year2021/day10.js) [11](src/year2021/day11.js) [12](src/year2021/day12.js) [13](src/year2021/day13.js) [14](src/year2021/day14.js) [15](src/year2021/day15.js) [16](src/year2021/day16.js) [17](src/year2021/day17.js) [18](src/year2021/day18.js) [19](src/year2021/day19.js) [20](src/year2021/day20.js) [21](src/year2021/day21.js) [22](src/year2021/day22.js) [23](src/year2021/day23.js) [24](src/year2021/day24.js) [25](src/year2021/day25.js) |
| 2022 | [1](src/year2022/day01.js) [2](src/year2022/day02.js) [3](src/year2022/day03.js) [4](src/year2022/day04.js) [5](src/year2022/day05.js) [6](src/year2022/day06.js) [7](src/year2022/day07.js) [8](src/year2022/day08.js) [9](src/year2022/day09.js) [10](src/year2022/day10.js) [11](src/year2022/day11.js) [12](src/year2022/day12.js) [13](src/year2022/day13.js) [14](src/year2022/day14.js) [15](src/year2022/day15.js) [16](src/year2022/day16.js) [17](src/year2022/day17.js) [18](src/year2022/day18.js) [19](src/year2022/day19.js) [20](src/year2022/day20.js) [21](src/year2022/day21.js) [22](src/year2022/day22.js) [23](src/year2022/day23.js) [24](src/year2022/day24.js) [25](src/year2022/day25.js) |
| 2023 | [1](src/year2023/day01.js) [2](src/year2023/day02.js) [3](src/year2023/day03.js) [4](src/year2023/day04.js) [5](src/year2023/day05.js) [6](src/year2023/day06.js) [7](src/year2023/day07.js) [8](src/year2023/day08.js) [9](src/year2023/day09.js) [10](src/year2023/day10.js) [11](src/year2023/day11.js) [12](src/year2023/day12.js) [13](src/year2023/day13.js) [14](src/year2023/day14.js) [15](src/year2023/day15.js) [16](src/year2023/day16.js) [17](src/year2023/day17.js) [18](src/year2023/day18.js) [19](src/year2023/day19.js) [20](src/year2023/day20.js) [21](src/year2023/day21.js) [22](src/year2023/day22.js) [23](src/year2023/day23.js) [24](src/year2023/day24.js) [25](src/year2023/day25.js) |
| 2024 | [1](src/year2024/day01.js) [2](src/year2024/day02.js) [3](src/year2024/day03.js) [4](src/year2024/day04.js) [5](src/year2024/day05.js) [6](src/year2024/day06.js) [7](src/year2024/day07.js) [8](src/year2024/day08.js) [9](src/year2024/day09.js) [10](src/year2024/day10.js) [11](src/year2024/day11.js) [12](src/year2024/day12.js) [13](src/year2024/day13.js) [14](src/year2024/day14.js) [15](src/year2024/day15.js) [16](src/year2024/day16.js) [17](src/year2024/day17.js) [18](src/year2024/day18.js) [19](src/year2024/day19.js) [20](src/year2024/day20.js) [21](src/year2024/day21.js) [22](src/year2024/day22.js) [23](src/year2024/day23.js) [24](src/year2024/day24.js) [25](src/year2024/day25.js) |
| 2025 | [1](src/year2025/day01.js) [2](src/year2025/day02.js) [3](src/year2025/day03.js) [4](src/year2025/day04.js) [5](src/year2025/day05.js) [6](src/year2025/day06.js) [7](src/year2025/day07.js) [8](src/year2025/day08.js) [9](src/year2025/day09.js) [10](src/year2025/day10.js) [11](src/year2025/day11.js) [12](src/year2025/day12.js) |
| 2026 | [1](src/year2026/day01.js) [2](src/year2026/day02.js) [3](src/year2026/day03.js) [4](src/year2026/day04.js) [5](src/year2026/day05.js) [6](src/year2026/day06.js) [7](src/year2026/day07.js) [8](src/year2026/day08.js) [9](src/year2026/day09.js) [10](src/year2026/day10.js) [11](src/year2026/day11.js) [12](src/year2026/day12.js) |

## Disclaimer

This is an unofficial project and is not affiliated with Advent of Code.

The extension is intended for educational purposes, solution comparison, and debugging. Users are encouraged to solve puzzles independently before consulting the provided solutions.

## Privacy

For information about how the extension handles user data, see the [Privacy Policy](PRIVACY.md).

## License

This project is licensed under the [MIT License](LICENSE).
