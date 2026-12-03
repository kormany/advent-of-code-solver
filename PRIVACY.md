# Privacy Policy

**Last updated: December 3, 2026**

## Overview

Advent of Code Solver is an unofficial browser extension designed to solve Advent of Code puzzles locally using built-in JavaScript solutions.

## Data Handling

The extension accesses the following information to provide its functionality:

- Advent of Code display name
- Puzzle year, day, and part
- Puzzle input
- Calculated puzzle answers
- User preferences
- Input request timestamps

Puzzle inputs, display names used in cache keys, user preferences, and request timestamps are stored locally using the browser's extension storage API.

## Network Requests

The extension retrieves puzzle inputs directly from adventofcode.com using the user's existing authenticated browser session.

Puzzle inputs are cached locally, and requests are rate-limited to reduce unnecessary network traffic.

The extension does not directly read or store authentication cookies or passwords.

## Data Sharing

The extension does not transmit collected user data to its developer, analytics services, advertising networks, or other third-party services.

All puzzle-solving algorithms are executed locally in the user's browser.

## Data Retention and Removal

Cached puzzle inputs can be removed using the extension's settings interface. User preferences can be restored to their default values at any time.

Uninstalling the extension removes its locally stored extension data, subject to the browser's storage behavior.

## Permissions

- `storage`: Used to store user preferences, puzzle inputs, and request timestamps.
- `https://adventofcode.com/*`: Used to detect puzzles, retrieve puzzle inputs, and insert calculated answers.

## Contact

For questions regarding this privacy policy, please open an issue in the [GitHub repository](https://github.com/kormany/advent-of-code-solver/issues).