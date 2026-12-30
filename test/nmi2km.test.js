import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/nmi2km.js';

test('nmi2km', () => {
  assert.equal(run(['10']), '18.52');
});

test('nmi2km rejects bad input', () => {
  assert.throws(() => run(['a']));
});
