import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { performance } from 'node:perf_hooks';
import { Intcode } from '../src/year2019/intcode.js';
import { decodeRegistration } from '../src/year2019/ocr.js';
import { part1 as diskUsed } from '../src/year2017/day14.js';

const content = readFileSync(
    new URL('../dist/content.js', import.meta.url), 'utf8');
const popup = readFileSync(
    new URL('../dist/popup.js', import.meta.url), 'utf8');

const flush = () => new Promise(resolve => setImmediate(resolve));

function createPage(options = {}) {
    const {
        year = 2015, day = 1, part = 1, user = 'test-user',
        settings = {}, input = '((())', cached = true,
        puzzle = true, completed = false
    } = options;
    const cacheKey = 'input_' + user + '_' + year + '_' + day;
    const storage = { settings };
    if (cached) storage[cacheKey] = input;

    let onMessage, onChanged;
    const requests = [];
    const answerField = { value: '' };
    const errors = [];

    function querySelector(selector) {
        switch (selector) {
            case 'article.day-desc':
                return puzzle ? {} : null;
            case 'input[name="level"]':
                return part === null ? null : { value: String(part) };
            case 'header .user':
                return user === null ? null : {
                    firstChild: { textContent: user }
                };
            case '.day-success':
                return completed ? {} : null;
            case 'input[name="answer"]':
                return answerField;
            default:
                return null;
        }
    }

    const chrome = {
        runtime: {
            getManifest: () => ({ version: '1.0.0' }),
            onMessage: { addListener: fn => { onMessage = fn; } }
        },
        storage: {
            local: {
                async get(key) {
                    if (key === null) return { ...storage };
                    if (key in storage) return { [key]: storage[key] };
                    return {};
                },
                async set(items) {
                    Object.assign(storage, items);
                    if ('settings' in items)
                        onChanged({ settings: {} }, 'local');
                },
                async remove(keys) {
                    for (const key of keys) delete storage[key];
                }
            },
            onChanged: { addListener: fn => { onChanged = fn; } }
        },
        tabs: {
            async query() {
                return [{ id: 1, url: 'https://adventofcode.com/' }];
            },
            async sendMessage(id, message) {
                let response;
                onMessage(message, {}, value => { response = value; });
                return response;
            }
        }
    };

    runInNewContext(content, {
        chrome, performance, setTimeout, clearTimeout,
        console: { log() {}, error(error) { errors.push(error); } },
        document: { querySelector },
        window: { location: { pathname: '/' + year + '/day/' + day } },
        navigator: { locks: { request: async (name, fn) => fn() } },
        async fetch(url) {
            requests.push(url);
            return { ok: true, text: async () => input };
        }
    });

    async function getState() {
        for (let i = 0; i < 10; i++) {
            await flush();
            const state = await chrome.tabs.sendMessage(1, {
                type: 'GET_STATE'
            });

            if (state.status !== 'loading') return state;
        }
        throw new Error('Content script did not finish.');
    }

    return { chrome, storage, requests, answerField, getState, errors };
}

function createPopup(page) {
    const elements = new Map();

    function getElementById(id) {
        if (!elements.has(id)) {
            const listeners = new Map();
            elements.set(id, {
                hidden: id === 'settings-view',
                checked: false,
                addEventListener(event, listener) {
                    listeners.set(event, listener);
                },
                async trigger(event) {
                    await listeners.get(event)();
                },
                toggleAttribute() {},
                setAttribute() {}
            });
        }
        return elements.get(id);
    }

    runInNewContext(popup, {
        chrome: page.chrome,
        document: { getElementById },
        setTimeout: () => 1,
        clearTimeout() {},
        confirm: () => true,
        console: { log() {}, error(error) { page.errors.push(error); } }
    });

    return getElementById;
}

test('bundled content script calculates cached answers', async () => {
    const page = createPage();
    const state = await page.getState();

    assert.equal(state.status, 'success');
    assert.equal(state.answer, '1');
    assert.equal(state.inputStatus, 'cache');
    assert.equal(page.answerField.value, '');
    assert.equal(page.requests.length, 0);
    assert.equal(page.errors.length, 0);
});

test('automatically registers days absent from the old manifest', async () => {
    const page = createPage({ year: 2026, day: 4, input: 'rgb?' });
    const state = await page.getState();

    assert.equal(state.answer, '3');
    assert.equal(state.solverAvailable, true);
    assert.equal(state.status, 'success');
});

test('last day of 2026 is registered', async () => {
    const page = createPage({
        year: 2026, day: 12,
        input: 'Room "T":\n\nTTT\nTTT\nTTT\n\n#.#\n...\n#.#'
    });
    const state = await page.getState();

    assert.equal(state.answer, '59048');
    assert.equal(state.status, 'success');
});

test('uncached input is fetched, cached and inserted', async () => {
    const page = createPage({
        cached: false, settings: { autoInsert: true }
    });
    const state = await page.getState();

    assert.equal(state.inputStatus, 'server');
    assert.equal(page.answerField.value, '1');
    assert.equal(page.storage['input_test-user_2015_1'], '((())');
    assert.deepEqual(page.requests, ['/2015/day/1/input']);
    assert.equal(state.status, 'success');
});

test('disabled extension does not fetch input', async () => {
    const page = createPage({
        cached: false, settings: { enabled: false }
    });
    const state = await page.getState();

    assert.equal(state.status, 'warning');
    assert.equal(state.solverAvailable, false);
    assert.equal(page.requests.length, 0);
});

test('non-puzzle, signed-out and completed pages are handled', async () => {
    const nonPuzzle = createPage({ puzzle: false });
    const signedOut = createPage({ user: null });
    const completed = createPage({ part: null, completed: true });

    assert.equal((await nonPuzzle.getState()).status, 'warning');
    assert.equal((await signedOut.getState()).status, 'warning');
    assert.equal((await completed.getState()).status, 'success');
});

test('unavailable solver is reported without fetching', async () => {
    const page = createPage({ year: 2099, cached: false });
    const state = await page.getState();

    assert.equal(state.status, 'warning');
    assert.equal(state.solverAvailable, false);
    assert.equal(page.requests.length, 0);
});

test('popup displays answers and updates settings and cache', async () => {
    const page = createPage();
    await page.getState();
    const element = createPopup(page);
    await flush();

    assert.equal(element('answer').textContent, '1');
    assert.equal(element('year').textContent, 2015);

    await element('settings-button').trigger('click');
    assert.equal(element('enabled').checked, true);
    assert.equal(element('cache-count').textContent, 1);

    element('enabled').checked = false;
    await element('enabled').trigger('change');
    assert.equal(page.storage.settings.enabled, false);
    assert.equal((await page.getState()).status, 'warning');

    await element('clear-cache-button').trigger('click');
    assert.equal(element('cache-count').textContent, 0);
    assert.equal(page.errors.length, 0);
});

test('Intcode and OCR work as independent modules', () => {
    const program = [109, 1, 204, -1, 99];
    assert.deepEqual(new Intcode(program).drain(), [109]);
    assert.equal(decodeRegistration([
        '.##.', '#..#', '#..#', '####', '#..#', '#..#'
    ]), 'A');
});

test('2017 disk solver loads its knot hash dependency directly', () => {
    assert.equal(diskUsed('flqrgnkx'), 8108);
});
