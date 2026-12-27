import assert from 'node:assert/strict';
import test from 'node:test';
import { isSnowSeason } from './snow-season.mjs';

test('snow is off on November 30 at 23:59 Sri Lanka time', () => {
  assert.equal(isSnowSeason(new Date('2025-11-30T18:29:00.000Z')), false);
});

test('snow starts on December 1 at 00:00 Sri Lanka time', () => {
  assert.equal(isSnowSeason(new Date('2025-11-30T18:30:00.000Z')), true);
});

test('snow remains on December 31 at 23:59 Sri Lanka time', () => {
  assert.equal(isSnowSeason(new Date('2025-12-31T18:29:00.000Z')), true);
});

test('snow stops on January 1 at 00:00 Sri Lanka time', () => {
  assert.equal(isSnowSeason(new Date('2025-12-31T18:30:00.000Z')), false);
});
