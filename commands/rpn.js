export const description = 'Evaluate reverse Polish notation such as 3 4 + 2 x';

const operators = {
  '+': (a, b) => a + b, '-': (a, b) => a - b, x: (a, b) => a * b, '*': (a, b) => a * b, '/': (a, b) => a / b, '^': (a, b) => a ** b,
};

export function run(args) {
  const stack = [];
  for (const token of args.join(' ').trim().split(/\s+/)) {
    if (Object.hasOwn(operators, token)) {
      if (stack.length < 2) throw new Error(`not enough numbers before "${token}"`);
      const [b, a] = [stack.pop(), stack.pop()];
      stack.push(operators[token](a, b));
    } else if (token && Number.isFinite(Number(token))) stack.push(Number(token));
    else throw new Error(`unexpected "${token}"`);
  }
  if (stack.length !== 1) throw new Error('expected one result');
  return String(stack[0]);
}
