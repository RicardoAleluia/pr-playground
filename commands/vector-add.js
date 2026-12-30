export const description = 'Add vectors such as 1,2 3,4';

export function run(args) {
  const vectors = args.map((arg) => arg.split(',').map(Number));
  if (!vectors.length || !vectors.every((vector) => vector.length === vectors[0].length && vector.every(Number.isFinite))) {
    throw new Error('expected vectors of the same length');
  }
  return vectors.reduce((total, vector) => total.map((value, index) => value + vector[index])).join(',');
}
