#!/usr/bin/env node
const {log, readLines, sum, split, unique} = require("./common");

/* * * * * * * *
 * * DAY  02 * *
 * * * * * * * */

const input = readLines('../inputs/02.txt');

/* * * * * * * *
 * * Part #1 * *
 * * * * * * * */

const labels = input.map(str => [...str].reduce((counts, letter) => ((counts[letter] = (counts[letter] ?? 0) + 1), counts), {}));

const hasTwos = labels.filter(label => Object.values(label).includes(2));
const hasThrees = labels.filter(label => Object.values(label).includes(3));

log('solution #1:', hasTwos.length * hasThrees.length);

log('\n-----------------------------------------------------------\n')

/* * * * * * * *
 * * Part #2 * *
 * * * * * * * */

for (let i = 0; i < input.length; i++) {
    for (let j = i+1; j < input.length; j++) {
        let string = `${input[i]} ${input[j]}`;
        if (/^(\S+).(\S+) \1.\2$/.test(string)) {
            const commons = string.replace(/^(\S+).(\S+) \1.\2$/, '$1$2');
            log('solution #2:', commons);
        }
    }
}
