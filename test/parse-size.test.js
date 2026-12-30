import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/parse-size.js';

test('parse-size', () => {
  assert.equal(run(['1.5GB']), '1500000000');
  assert.equal(run(['2', 'MiB']), '2097152');
  assert.equal(run(['10b']), '10');
});

test('parse-size rejects bad input', () => {
  assert.throws(() => run(['big']));
});
