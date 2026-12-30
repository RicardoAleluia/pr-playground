export const description = 'Convert a URL query string to JSON';

export function run([input]) {
  const entries = [...new URLSearchParams((input ?? '').replace(/^[^?]*\?/, ''))];
  if (!entries.length) throw new Error('expected a query string such as a=1&b=2');
  return JSON.stringify(Object.fromEntries(entries));
}
