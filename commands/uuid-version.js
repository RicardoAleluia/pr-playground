export const description = 'Version of a UUID';

export function run([input]) {
  const match = /^[\da-f]{8}-[\da-f]{4}-([1-8])[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i.exec(input ?? '');
  if (!match) throw new Error('expected a UUID');
  return match[1];
}
