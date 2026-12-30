import { STATUS_CODES } from 'node:http';

export const description = 'Name of an HTTP status code';

export function run([code]) {
  if (!Object.hasOwn(STATUS_CODES, code ?? '')) throw new Error('unknown status code');
  return STATUS_CODES[code];
}
