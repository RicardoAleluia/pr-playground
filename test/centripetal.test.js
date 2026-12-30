import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/centripetal.js';

test('centripetal', () => {
  assert.equal(run(['2', '3', '6']), '3');
});

test('centripetal rejects bad input', () => {
  assert.throws(() => run(['2', '3']));
});
