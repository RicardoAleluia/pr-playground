export const description = 'Convert a Cookie header to JSON';

export function run(args) {
  const pairs = args.join(' ').split(/;\s*/).filter(Boolean).map((part) => [part.split('=')[0].trim(), part.split('=').slice(1).join('=')]);
  if (!pairs.length || !pairs.every(([name]) => name)) throw new Error('expected cookies such as a=1; b=2');
  return JSON.stringify(Object.fromEntries(pairs));
}
