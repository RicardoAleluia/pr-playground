export const description = 'Score a full bowling game such as X 7/ 9- X X X 81 X 9/ XXX';

export function run(args) {
  const marks = args.join('').toUpperCase().replace(/\s/g, '');
  if (!/^[X\d/-]{11,21}$/.test(marks) || marks[0] === '/') throw new Error('expected a full game');
  const rolls = [];
  for (const mark of marks) rolls.push(mark === 'X' ? 10 : mark === '/' ? 10 - rolls.at(-1) : mark === '-' ? 0 : Number(mark));
  let [total, index] = [0, 0];
  for (let frame = 0; frame < 10; frame += 1) {
    const strike = rolls[index] === 10;
    const count = strike || rolls[index] + rolls[index + 1] === 10 ? 3 : 2;
    if (index + count > rolls.length || (!strike && rolls[index] + rolls[index + 1] > 10)) throw new Error('expected a full game');
    total += rolls.slice(index, index + count).reduce((sum, roll) => sum + roll, 0);
    index += strike ? 1 : 2;
  }
  return String(total);
}
