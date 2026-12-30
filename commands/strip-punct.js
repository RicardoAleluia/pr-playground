export const description = 'Remove punctuation from text';

export function run(args) {
  return args.join(' ').replace(/[\p{P}\p{S}]/gu, '');
}
