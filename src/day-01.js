#!/usr/bin/env node
const {log, readLines, toNumber, sum} = require("./common");

/* * * * * * * *
 * * DAY  01 * *
 * * * * * * * */

const input = readLines('../inputs/01.txt', toNumber);

/* * * * * * * *
 * * Part #1 * *
 * * * * * * * */

log('solution #1:', input, sum(input));

log('\n-----------------------------------------------------------\n');

/* * * * * * * *
 * * Part #2 * *
 * * * * * * * */

const reached = {};
let freq = 0;
for (let i = 0; ; i = (i + 1) % input.length) {
    if (reached[freq]) break;
    reached[freq] = true;
    freq += input[i];
}

log('solution #2:', freq);
