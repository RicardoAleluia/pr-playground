import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ratio2db.js';

test('ratio2db', () => {
  assert.equal(run(['1000']), '30');
});

test('ratio2db rejects bad input', () => {
  assert.throws(() => run(['0']));
});
