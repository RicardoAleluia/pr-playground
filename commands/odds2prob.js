export const description = 'Convert odds such as 3:1 to a probability';

export function run([input]) {
  const match = /^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?)$/.exec(input ?? '');
  const [win, lose] = match ? [Number(match[1]), Number(match[2])] : [0, 0];
  if (!(win + lose)) throw new Error('expected odds such as 3:1');
  return String(Number((win / (win + lose)).toFixed(4)));
}
