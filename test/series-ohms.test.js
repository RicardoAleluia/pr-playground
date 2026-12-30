import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/series-ohms.js';

test('series-ohms', () => {
  assert.equal(run(['100', '220', '330']), '650');
});

test('series-ohms rejects bad input', () => {
  assert.throws(() => run(['0']));
});
