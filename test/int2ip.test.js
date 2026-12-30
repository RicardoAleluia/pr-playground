import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/int2ip.js';

test('int2ip', () => {
  assert.equal(run(['3232235777']), '192.168.1.1');
});

test('int2ip rejects bad input', () => {
  assert.throws(() => run(['4294967296']));
});
