export const description = 'Put a clap between words';

export function run(args) {
  return args.join(' ').trim().split(/\s+/).join(' 👏 ');
}
