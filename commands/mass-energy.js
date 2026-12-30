export const description = 'Energy in joules held in a mass, E = mc²: mass-energy <kg>';

export function run([input]) {
  const kg = Number(input);
  if (!(kg > 0)) throw new Error('expected a positive <kg>');
  return String(Number((kg * 299_792_458 ** 2).toPrecision(6)));
}
