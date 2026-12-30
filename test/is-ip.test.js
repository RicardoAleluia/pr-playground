import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/is-ip.js';

test('is-ip', () => {
  assert.equal(run(['192.168.1.1']), 'IPv4');
  assert.equal(run(['::1']), 'IPv6');
  assert.equal(run(['300.1.1.1']), 'no');
});
