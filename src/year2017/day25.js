registerSolver(2017, 25, 1, function(input) {
    const sections = input
        .trim()
        .replace(/\r/g, '')
        .split(/\n\s*\n/);
    let state = sections[0].match(/Begin in state (\w+)/)[1];
    const steps = Number(sections[0].match(/after (\d+) steps/)[1]);
    const rules = new Map();
    for (const section of sections.slice(1)) {
        const name = section.match(/In state (\w+):/)[1];
        const actions = [];
        for (const match of section.matchAll(
            new RegExp(
                'If the current value is ([01]):\\s*' +
                '- Write the value ([01])\\.\\s*' +
                '- Move one slot to the (left|right)\\.\\s*' +
                '- Continue with state (\\w+)\\.',
                'g'
            )
        )) {
            actions[Number(match[1])] = {
                write: Number(match[2]),
                move: match[3] === 'left' ? -1 : 1,
                next: match[4]
            };
        }
        rules.set(name, actions);
    }
    const ones = new Set();
    let cursor = 0;
    for (let i = 0; i < steps; i++) {
        const action = rules.get(state)[ones.has(cursor) ? 1 : 0];
        if (action.write) ones.add(cursor);
        else ones.delete(cursor);
        cursor += action.move;
        state = action.next;
    }
    return ones.size;
});
