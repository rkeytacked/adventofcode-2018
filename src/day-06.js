#!/usr/bin/env node
const {log, readLines, toNumber, sum, split, min, max, key, sort} = require("./common");

/* * * * * * * *
 * * DAY  06 * *
 * * * * * * * */

const input = readLines('../inputs/06.txt', split(/,\s*/g, toNumber));

const [minX, maxX] = [min(input.map(([x]) => x)), max(input.map(([x]) => x))];
const [minY, maxY] = [min(input.map(([, y]) => y)), max(input.map(([, y]) => y))];

/* * * * * * * *
 * * Part #1 * *
 * * * * * * * */

const distances = {};
const areaSizes = Object.fromEntries(input.map((_, i) => [i, 0]));

for (let x = minX; x <= maxX; x++) {
    for (let y = minY; y <= maxY; y++) {
        let dist = input.map(([ix, iy], i) => [i, Math.abs(ix - x) + Math.abs(iy - y)]);
        distances[key(x,y)] = Object.fromEntries(dist);
        const [[nr, dist1], [, dist2]] = dist.sort(([, a], [, b]) => a - b);
        if (dist1 < dist2) {
            if (x === minX || x === maxX || y === minY || y === maxY) {
                delete areaSizes[nr];
            } else if (areaSizes[nr] !== undefined) {
                areaSizes[nr]++;
            }
        }
    }
}

log('solution #1:', sort(Object.values(areaSizes)).pop());

log('\n-----------------------------------------------------------\n');

/* * * * * * * *
 * * Part #2 * *
 * * * * * * * */

log('solution #2:', Object.values(distances).filter(o => sum(Object.values(o)) < 10_000).length);
