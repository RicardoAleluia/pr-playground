export const description = 'Raise a version: semver-bump <major|minor|patch> <version>';

export function run([level, version]) {
  const match = /^(v?)(\d+)\.(\d+)\.(\d+)$/.exec(version ?? '');
  const index = ['major', 'minor', 'patch'].indexOf(level);
  if (!match || index === -1) throw new Error('expected <major|minor|patch> <version>');
  const parts = match.slice(2).map((part, position) => (position > index ? 0 : Number(part) + (position === index ? 1 : 0)));
  return match[1] + parts.join('.');
}
