import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/subnet.js';

test('subnet', () => {
  assert.equal(run(['192.168.1.10/24']), 'network: 192.168.1.0\nmask: 255.255.255.0\nlast: 192.168.1.255\naddresses: 256');
});

test('subnet rejects bad input', () => {
  assert.throws(() => run(['192.168.1.10']));
  assert.throws(() => run(['1.1.1.1/33']));
});
