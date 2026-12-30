import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/reverse-dns.js';

test('reverse-dns', () => {
  assert.equal(run(['192.168.1.10']), '10.1.168.192.in-addr.arpa');
});

test('reverse-dns rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
