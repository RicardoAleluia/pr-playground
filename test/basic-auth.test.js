import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/basic-auth.js';

test('basic-auth', () => {
  assert.equal(run(['aladdin', 'opensesame']), 'Authorization: Basic YWxhZGRpbjpvcGVuc2VzYW1l');
});

test('basic-auth rejects bad input', () => {
  assert.throws(() => run(['aladdin']));
});
