import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/tetrad.js';

test('tetrad', () => {
  assert.equal(run(['#ff0000']), '#80ff00 #00ffff #8000ff');
});

test('tetrad rejects bad input', () => {
  assert.throws(() => run(['red']));
});
