import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ip2int.js';

test('ip2int', () => {
  assert.equal(run(['192.168.0.1']), '3232235521');
});

test('ip2int rejects bad input', () => {
  assert.throws(() => run(['256.0.0.1']));
});
