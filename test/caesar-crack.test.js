import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/caesar-crack.js';

test('caesar-crack', () => {
  assert.equal(run(['b']), ' 1: a\n 2: z\n 3: y\n 4: x\n 5: w\n 6: v\n 7: u\n 8: t\n 9: s\n10: r\n11: q\n12: p\n13: o\n14: n\n15: m\n16: l\n17: k\n18: j\n19: i\n20: h\n21: g\n22: f\n23: e\n24: d\n25: c');
});

test('caesar-crack rejects bad input', () => {
  assert.throws(() => run(['123']));
});
