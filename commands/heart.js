export const description = 'Draw a heart of stars';

export function run() {
  return [' **   ** ', '**** ****', '*********', ' ******* ', '  *****  ', '   ***   ', '    *    '].map((line) => line.trimEnd()).join('\n');
}
