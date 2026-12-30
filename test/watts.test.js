import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/watts.js';

test('watts', () => {
  assert.equal(run(['230', '10']), '2300');
});

test('watts rejects bad input', () => {
  assert.throws(() => run(['230']));
});
