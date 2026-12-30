export const description = 'Creation time of a Discord ID';

export function run([input]) {
  if (!/^\d{15,20}$/.test(input ?? '')) throw new Error('expected a Discord ID');
  return new Date(Number(BigInt(input) >> 22n) + 1_420_070_400_000).toISOString();
}
