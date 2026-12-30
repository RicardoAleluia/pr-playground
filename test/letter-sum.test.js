import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/letter-sum.js';

test('letter-sum', () => {
  assert.equal(run(['abc']), '6');
  assert.equal(run(['Zoo']), '56');
});
