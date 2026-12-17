import { readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = new URL('./', import.meta.url);
const imports = [];
const registrations = [];

const years = (await readdir(new URL('src/', root), {
    withFileTypes: true
})).filter(entry => entry.isDirectory() && /^year\d{4}$/.test(entry.name));

for (const { name: folder } of years.sort((a, b) =>
    a.name.localeCompare(b.name))) {
    const year = Number(folder.slice(4));
    const directory = new URL('src/' + folder + '/', root);
    const files = (await readdir(directory, { withFileTypes: true }))
        .filter(entry => entry.isFile() && /^day\d{2}\.js$/.test(entry.name));

    for (const { name: file } of files.sort((a, b) =>
        a.name.localeCompare(b.name))) {
        const day = Number(file.slice(3, 5));
        const source = './src/' + folder + '/' + file;
        const solver = await import(new URL(source, root));

        if (typeof solver.part1 !== 'function') {
            throw new Error(source + ' does not export part1.');
        }

        for (const part of [1, 2]) {
            const name = 'part' + part;
            if (!(name in solver)) continue;

            if (typeof solver[name] !== 'function') {
                throw new Error(source + ': ' + name + ' is not a function.');
            }

            const alias = 'solve_' + year + '_' + day + '_' + part;
            imports.push('import { ' + name + ' as ' + alias +
                ' } from ' + JSON.stringify(source) + ';');
            registrations.push('registerSolver(' + year + ', ' + day +
                ', ' + part + ', ' + alias + ');');
        }
    }
}

const options = {
    absWorkingDir: fileURLToPath(root),
    bundle: true,
    platform: 'browser',
    format: 'iife',
    sourcemap: true
};

await build({
    ...options,
    stdin: {
        contents: [
            "import { registerSolver } from './src/core/solverRegistry.js';",
            "import { start } from './src/content.js';",
            ...imports,
            ...registrations,
            'start();'
        ].join('\n'),
        resolveDir: fileURLToPath(root),
        sourcefile: 'content-entry.js'
    },
    outfile: 'dist/content.js'
});

await build({
    ...options,
    entryPoints: ['popup/popup.js'],
    outfile: 'dist/popup.js'
});

console.log('Built ' + registrations.length + ' solvers.');
