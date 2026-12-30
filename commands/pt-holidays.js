export const description = 'National holidays of Portugal in a year';

export function run([input]) {
  if (!/^\d{4}$/.test(input ?? '') || Number(input) < 1583) throw new Error('expected a year from 1583');
  const year = Number(input);
  const [a, b, c] = [year % 19, Math.floor(year / 100), year % 100];
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const n = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
  const easter = Date.UTC(year, Math.floor(n / 31) - 1, (n % 31) + 1);
  const moving = (days) => new Date(easter + days * 86_400_000).toISOString().slice(5, 10);
  const days = [['01-01', 'Ano Novo'], [moving(-2), 'Sexta-feira Santa'], [moving(0), 'Páscoa'], ['04-25', 'Dia da Liberdade'],
    ['05-01', 'Dia do Trabalhador'], [moving(60), 'Corpo de Deus'], ['06-10', 'Dia de Portugal'], ['08-15', 'Assunção'],
    ['10-05', 'Implantação da República'], ['11-01', 'Todos os Santos'], ['12-01', 'Restauração da Independência'],
    ['12-08', 'Imaculada Conceição'], ['12-25', 'Natal']];
  return days.sort((x, y) => x[0].localeCompare(y[0])).map(([day, name]) => `${year}-${day} ${name}`).join('\n');
}
