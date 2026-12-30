import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/kwh2mj.js';

test('kwh2mj', () => {
  assert.equal(run(['10']), '36');
});

test('kwh2mj rejects bad input', () => {
  assert.throws(() => run(['a']));
});
