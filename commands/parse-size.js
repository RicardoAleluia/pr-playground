export const description = 'Convert a size such as 1.5GB or 2MiB to bytes';

export function run(args) {
  const match = /^(\d+(?:\.\d+)?)\s*([kmgtp]?)(i?)b?$/i.exec(args.join(' '));
  if (!match || (match[3] && !match[2])) throw new Error('expected a size such as 1.5GB or 2MiB');
  const power = ' kmgtp'.indexOf(match[2].toLowerCase() || ' ');
  return String(Math.round(match[1] * (match[3] ? 1024 : 1000) ** power));
}
