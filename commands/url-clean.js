export const description = 'Remove tracking parameters from a URL';

export function run([input]) {
  if (!URL.canParse(input ?? '')) throw new Error('expected a URL');
  const url = new URL(input);
  for (const name of [...url.searchParams.keys()]) {
    if (/^(?:utm_\w+|fbclid|gclid|msclkid|mc_[ce]id|igshid)$/i.test(name)) url.searchParams.delete(name);
  }
  return url.href;
}
