import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ipv6-expand.js';

test('ipv6-expand', () => {
  assert.equal(run(['2001:db8::1']), '2001:0db8:0000:0000:0000:0000:0000:0001');
});

test('ipv6-expand rejects bad input', () => {
  assert.throws(() => run(['1.2.3.4']));
});
