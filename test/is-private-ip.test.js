import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-private-ip.js';

test('is-private-ip', () => {
  assert.equal(run(['172.16.0.1']), 'yes');
  assert.equal(run(['8.8.8.8']), 'no');
});

test('is-private-ip rejects bad input', () => {
  assert.throws(() => run(['300.1.1.1']));
});
