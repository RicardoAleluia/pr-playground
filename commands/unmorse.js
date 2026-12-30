export const description = 'Decode Morse code (words separated by /)';

const codes = {
  a: '.-', b: '-...', c: '-.-.', d: '-..', e: '.', f: '..-.', g: '--.', h: '....', i: '..',
  j: '.---', k: '-.-', l: '.-..', m: '--', n: '-.', o: '---', p: '.--.', q: '--.-', r: '.-.',
  s: '...', t: '-', u: '..-', v: '...-', w: '.--', x: '-..-', y: '-.--', z: '--..',
  0: '-----', 1: '.----', 2: '..---', 3: '...--', 4: '....-',
  5: '.....', 6: '-....', 7: '--...', 8: '---..', 9: '----.',
};

const letters = Object.fromEntries(Object.entries(codes).map(([char, code]) => [code, char]));

export function run(args) {
  return args
    .join(' ')
    .split('/')
    .map((word) => word.trim().split(/\s+/).map((code) => {
      if (!letters[code]) throw new Error(`cannot decode "${code}"`);
      return letters[code];
    }).join(''))
    .join(' ');
}
