export const description = 'Build a data URI: data-uri <mime type> <text>';

export function run([type, ...rest]) {
  if (!/^[\w.+-]+\/[\w.+-]+$/.test(type ?? '') || !rest.length) throw new Error('expected <mime type> <text>');
  return `data:${type};base64,${Buffer.from(rest.join(' ')).toString('base64')}`;
}
