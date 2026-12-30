import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/zodiac.js';

test('zodiac', () => {
  assert.equal(run(['2000-08-01']), 'Leo');
  assert.equal(run(['2000-12-30']), 'Capricorn');
  assert.equal(run(['2000-03-21']), 'Aries');
});

test('zodiac rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
