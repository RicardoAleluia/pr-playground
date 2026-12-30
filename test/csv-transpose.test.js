import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/csv-transpose.js';

test('csv-transpose', () => {
  assert.equal(run(['a,b\n1,2']), 'a,1\nb,2');
});

test('csv-transpose rejects bad input', () => {
  assert.throws(() => run(['a,b\n1']));
});
