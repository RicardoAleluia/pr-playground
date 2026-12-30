export const description = 'Spell text with the NATO alphabet';

const words = `Alfa Bravo Charlie Delta Echo Foxtrot Golf Hotel India Juliett Kilo Lima Mike
November Oscar Papa Quebec Romeo Sierra Tango Uniform Victor Whiskey Xray Yankee Zulu`.split(/\s+/);

export function run(args) {
  const letters = args.join('').toUpperCase().match(/[A-Z]/g);
  if (!letters) throw new Error('expected at least one letter');
  return letters.map((letter) => words[letter.charCodeAt(0) - 65]).join(' ');
}
