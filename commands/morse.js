export const description = 'Encode text as Morse code';

const codes = {
  a: '.-', b: '-...', c: '-.-.', d: '-..', e: '.', f: '..-.', g: '--.', h: '....', i: '..',
  j: '.---', k: '-.-', l: '.-..', m: '--', n: '-.', o: '---', p: '.--.', q: '--.-', r: '.-.',
  s: '...', t: '-', u: '..-', v: '...-', w: '.--', x: '-..-', y: '-.--', z: '--..',
  0: '-----', 1: '.----', 2: '..---', 3: '...--', 4: '....-',
  5: '.....', 6: '-....', 7: '--...', 8: '---..', 9: '----.',
};

export function run(args) {
  return args
    .join(' ')
    .toLowerCase()
    .split(/\s+/)
    .map((word) => [...word].map((char) => {
      if (!codes[char]) throw new Error(`cannot encode "${char}"`);
      return codes[char];
    }).join(' '))
    .join(' / ');
}
