export const description = 'Creation time of a version 7 UUID';

export function run([input]) {
  if (!/^[\da-f]{8}-[\da-f]{4}-7[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i.test(input ?? '')) throw new Error('expected a version 7 UUID');
  const date = new Date(Number.parseInt(input.replaceAll('-', '').slice(0, 12), 16));
  return date.toISOString();
}
