#!/usr/bin/env node
const {log, readLines, sum, toNumber, split, shiftUntil, min} = require("./common");

/* * * * * * * *
 * * DAY  05 * *
 * * * * * * * */

const [input] = readLines('../inputs/05.txt');

/* * * * * * * *
 * * Part #1 * *
 * * * * * * * */

function react(polymer) {
    for (let reacted = true; reacted;) {
        reacted = false;
        for (let i = 0; i < polymer.length - 1; i++) {
            const [a, b] = [polymer[i], polymer[i + 1]];
            if (a !== b && a.toLowerCase() === b.toLowerCase()) {
                polymer = polymer.substring(0, i) + polymer.substring(i + 2);
                i--;
                reacted = true;
            }
        }
    }
    return polymer;
}

log('solution #1:', react(input).length);

log('\n-----------------------------------------------------------\n');

/* * * * * * * *
 * * Part #2 * *
 * * * * * * * */

const reducedWithout = {};
for (let chr of [...input]) {
    chr = chr.toLowerCase();
    if (reducedWithout[chr] !== undefined) continue;
    reducedWithout[chr] = react([...input].filter(c => c.toLowerCase() !== chr).join('')).length;
}

log('solution #2:', min(Object.values(reducedWithout)));