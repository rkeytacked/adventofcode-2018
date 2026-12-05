#!/usr/bin/env node
const {log, sum, readCharArrays, toNumber, readLines, split, set} = require("./common");

/* * * * * * * *
 * * DAY  03 * *
 * * * * * * * */

let input = readLines('../inputs/03.txt', split(/\D+/g, toNumber));

/* * * * * * * *
 * * Part #1 * *
 * * * * * * * */

function* findOverlaps() {
    for (let i = 0; i < input.length; i++) {
        const [id, x, y, w, h] = input[i];
        for (let j = i + 1; j < input.length; j++) {
            const [id2, x2, y2, w2, h2] = input[j];
            const overlapXFrom = Math.max(x, x2);
            const overlapYFrom = Math.max(y, y2);
            const overlapXTo = Math.min(x + w, x2 + w2);
            const overlapYTo = Math.min(y + h, y2 + h2);
            if (overlapXTo > overlapXFrom && overlapYTo > overlapYFrom) {
                yield [[id,id2], overlapXFrom, overlapYFrom, overlapXTo - overlapXFrom, overlapYTo - overlapYFrom];
            }
        }
    }
}

const doubleClaims = set();

for (let [, x, y, w, h] of findOverlaps()) {
    for (let i = 0; i < w; i++) {
        for (let j = 0; j < h; j++) {
            doubleClaims.add([x + i, y + j]);
        }
    }
}

log('solution #1:', doubleClaims.size);

log('\n-----------------------------------------------------------\n')

/* * * * * * * *
 * * Part #2 * *
 * * * * * * * */

const ids = set(...input.map(([id]) => id));
for (let [[idA, idB]] of findOverlaps()) {
    ids.delete(idA);
    ids.delete(idB);
}

log('solution #2:', ...ids);
