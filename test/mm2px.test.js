import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mm2px.js';

test('mm2px', () => {
  assert.equal(run(['25.4']), '96');
  assert.equal(run(['210', '300']), '2480.31');
});

test('mm2px rejects bad input', () => {
  assert.throws(() => run(['a']));
});
