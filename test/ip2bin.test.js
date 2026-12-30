import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ip2bin.js';

test('ip2bin', () => {
  assert.equal(run(['192.168.1.1']), '11000000.10101000.00000001.00000001');
});

test('ip2bin rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
