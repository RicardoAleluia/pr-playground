export const description = 'Check a ^ or ~ range: semver-match <range> <version>';

export function run([range, version]) {
  const rule = /^([\^~]?)(\d+)\.(\d+)\.(\d+)$/.exec(range ?? '');
  const match = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(version ?? '');
  if (!rule || !match) throw new Error('expected <range such as ^1.2.0> <version>');
  const [want, have] = [rule.slice(2).map(Number), match.slice(1).map(Number)];
  const changed = want.findIndex((part, index) => part !== have[index]);
  if (changed === -1) return 'yes';
  const firstUsed = want.findIndex((part) => part > 0);
  const fixed = rule[1] === '~' ? 1 : firstUsed === -1 ? 2 : firstUsed;
  return rule[1] && changed > fixed && have[changed] > want[changed] ? 'yes' : 'no';
}
