#!/usr/bin/env node
const {log, readLines, split} = require("./common");

/* * * * * * * *
 * * DAY  04 * *
 * * * * * * * */

const input = readLines('../inputs/04.txt').toSorted().map(split(/\D+/g));

const guards = {};

for (let i = 0, currentId; i < input.length; i++) {
    const [, , , , from, id] = input[i];
    if (id) {
        currentId = id;
        continue;
    }
    const [, , , , to] = input[++i];
    const guard = (guards[currentId] ??= {id: currentId, sleeps: [], total: 0, minutes: {}, maxMinutes: 0});
    guard.sleeps.push({from, to});
    for (let i = from; i < to; i++) {
        guard.minutes[i] = (guard.minutes[i] ?? 0) + 1;
        guard.maxMinutes = Math.max(guard.maxMinutes, guard.minutes[i]);
    }
    guard.total += to - from;
}

/* * * * * * * *
 * * Part #1 * *
 * * * * * * * */

let [sleepyGuard] = Object.values(guards).toSorted(({total: a}, {total: b}) => b - a);
let [[minute]] = Object.entries(sleepyGuard.minutes).toSorted(([, a], [, b]) => b - a);

log('solution #1:', sleepyGuard.id, '*', minute, '=', sleepyGuard.id * minute);

log('\n-----------------------------------------------------------\n');

/* * * * * * * *
 * * Part #2 * *
 * * * * * * * */

[sleepyGuard] = Object.values(guards).toSorted(({maxMinutes: a}, {maxMinutes: b}) => b - a);
[[minute]] = Object.entries(sleepyGuard.minutes).toSorted(([, a], [, b]) => b - a);

log('solution #2:', sleepyGuard.id, '*', minute, '=', sleepyGuard.id * minute);
