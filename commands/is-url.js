export const description = 'Check whether text is an http or https URL';

export function run([input]) {
  return URL.canParse(input ?? '') && /^https?:$/.test(new URL(input).protocol) ? 'yes' : 'no';
}
