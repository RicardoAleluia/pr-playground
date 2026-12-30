import { createHmac } from 'node:crypto';

export const description = 'Print an HMAC-SHA256: hmac <key> <text>';

export function run([key, ...rest]) {
  if (!key) throw new Error('expected <key> <text>');
  return createHmac('sha256', key).update(rest.join(' ')).digest('hex');
}
