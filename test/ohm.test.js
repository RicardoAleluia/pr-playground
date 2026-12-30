import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ohm.js';

test('ohm', () => {
  assert.equal(run(['12V', '2A']), '6ohm');
  assert.equal(run(['12V', '6ohm']), '2A');
  assert.equal(run(['2A', '6ohm']), '12V');
});

test('ohm rejects bad input', () => {
  assert.throws(() => run(['12V']));
  assert.throws(() => run(['12V', '5V']));
});
