export const description = 'Chance to roll at least a total: dice-odds <2d6> <total>';

export function run([dice, target]) {
  const match = /^([1-9]\d?)d([1-9]\d{0,2})$/i.exec(dice ?? '');
  const total = Number(target);
  if (!match || target === undefined || !Number.isInteger(total)) throw new Error('expected <dice such as 2d6> <total>');
  const [count, sides] = [Number(match[1]), Number(match[2])];
  let chances = [1];
  for (let die = 0; die < count; die += 1) {
    const next = Array(chances.length + sides).fill(0);
    chances.forEach((chance, sum) => {
      for (let face = 1; face <= sides; face += 1) next[sum + face] += chance / sides;
    });
    chances = next;
  }
  return `${(chances.reduce((sum, chance, value) => (value >= total ? sum + chance : sum), 0) * 100).toFixed(2)}%`;
}
