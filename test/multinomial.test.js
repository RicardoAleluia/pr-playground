import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/multinomial.js';

test('multinomial', () => {
  assert.equal(run(['1', '4', '4', '2']), '34650');
});

test('multinomial rejects bad input', () => {
  assert.throws(() => run(['-1']));
});
