import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/km2nmi.js';

test('km2nmi', () => {
  assert.equal(run(['18.52']), '10');
});

test('km2nmi rejects bad input', () => {
  assert.throws(() => run(['a']));
});
