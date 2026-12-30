export const description = 'Usable space of a RAID: raid-size <level> <disks> <size per disk>';

export function run(args) {
  const [level, disks, size] = args.map(Number);
  const rules = { 0: [2, disks], 1: [2, 1], 5: [3, disks - 1], 6: [4, disks - 2], 10: [4, disks / 2] };
  const [least, usable] = rules[level] ?? [Infinity];
  if (args.length !== 3 || !Number.isInteger(disks) || disks < least || !Number.isInteger(usable) || !(size > 0)) {
    throw new Error('expected <0|1|5|6|10> <enough disks> <size per disk>');
  }
  return String(Number((usable * size).toFixed(4)));
}
