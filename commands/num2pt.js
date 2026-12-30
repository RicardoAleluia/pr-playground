export const description = 'Write a number up to 999999 in Portuguese words';

const parse = (input) => {
  const value = Number(input);
  if (!input?.trim() || !Number.isSafeInteger(value) || value < 0) throw new Error('expected a whole number');
  return value;
};

const small = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'treze',
  'catorze', 'quinze', 'dezasseis', 'dezassete', 'dezoito', 'dezanove'];
const tens = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
const hundreds = ['', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos'];

const say = (value) => {
  if (value < 20) return small[value];
  if (value < 100) return tens[Math.floor(value / 10)] + (value % 10 ? ` e ${small[value % 10]}` : '');
  if (value === 100) return 'cem';
  if (value < 1000) return hundreds[Math.floor(value / 100)] + (value % 100 ? ` e ${say(value % 100)}` : '');
  const [thousands, rest] = [Math.floor(value / 1000), value % 1000];
  const start = thousands === 1 ? 'mil' : `${say(thousands)} mil`;
  if (!rest) return start;
  return `${start}${rest <= 100 || rest % 100 === 0 ? ' e ' : ' '}${say(rest)}`;
};

export function run([input]) {
  const value = parse(input);
  if (value > 999_999) throw new Error('expected a number up to 999999');
  return say(value);
}
