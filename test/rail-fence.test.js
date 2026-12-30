import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rail-fence.js';

test('rail-fence', () => {
  assert.equal(run(['3', 'WEAREDISCOVERED']), 'WECRERDSOEEAIVD');
});

test('rail-fence rejects bad input', () => {
  assert.throws(() => run(['1', 'abc']));
});
