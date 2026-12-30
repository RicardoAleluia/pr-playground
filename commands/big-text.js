export const description = 'Write digits in large characters';

const shapes = [' _ | ||_|', '     |  |', ' _  _||_ ', ' _  _| _|', '   |_|  |', ' _ |_  _|', ' _ |_ |_|', ' _   |  |', ' _ |_||_|', ' _ |_| _|'];

export function run(args) {
  const text = args.join('');
  if (!/^\d+$/.test(text)) throw new Error('expected digits');
  return [0, 3, 6].map((start) => [...text].map((digit) => shapes[digit].slice(start, start + 3)).join(' ').trimEnd()).join('\n');
}
