import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sha3.js';

test('sha3', () => {
  assert.equal(run(['abc']), '3a985da74fe225b2045c172d6bd390bd855f086e3e9d525b46bfe24511431532');
});
