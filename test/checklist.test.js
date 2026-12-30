import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/checklist.js';

test('checklist', () => {
  assert.equal(run(['test', 'ship']), '- [ ] test\n- [ ] ship');
});

test('checklist rejects bad input', () => {
  assert.throws(() => run([]));
});
