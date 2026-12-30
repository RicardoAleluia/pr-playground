export const description = 'Domain of a URL, without www';

export function run([input]) {
  if (!URL.canParse(input ?? '') || !new URL(input).hostname) throw new Error('expected a URL');
  return new URL(input).hostname.replace(/^www\./, '');
}
