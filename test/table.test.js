import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/table.js';

test('table', () => {
  assert.equal(run(['name,city', 'Ana,Porto']), '+------+-------+\n| name | city  |\n+------+-------+\n| Ana  | Porto |\n+------+-------+');
});

test('table rejects bad input', () => {
  assert.throws(() => run(['a,b', 'c']));
});
