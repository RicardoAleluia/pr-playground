export const description = 'Check whether text is a UUID';

export function run([input]) {
  return /^[\da-f]{8}-[\da-f]{4}-[1-8][\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i.test(input ?? '') ? 'yes' : 'no';
}
