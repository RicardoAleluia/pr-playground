import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ipv6-short.js';

test('ipv6-short', () => {
  assert.equal(run(['2001:0db8:0000:0000:0000:0000:0000:0001']), '2001:db8::1');
});

test('ipv6-short rejects bad input', () => {
  assert.throws(() => run(['1.2.3.4']));
});
