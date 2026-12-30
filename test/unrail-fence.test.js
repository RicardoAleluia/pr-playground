import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/unrail-fence.js';

test('unrail-fence', () => {
  assert.equal(run(['3', 'WECRERDSOEEAIVD']), 'WEAREDISCOVERED');
});

test('unrail-fence rejects bad input', () => {
  assert.throws(() => run(['1', 'abc']));
});
