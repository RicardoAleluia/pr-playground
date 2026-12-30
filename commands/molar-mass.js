export const description = 'Molar mass of a formula such as Ca(OH)2';

const weights = {
  H: 1.008, He: 4.0026, Li: 6.94, Be: 9.0122, B: 10.81, C: 12.011, N: 14.007, O: 15.999, F: 18.998, Ne: 20.18,
  Na: 22.99, Mg: 24.305, Al: 26.982, Si: 28.085, P: 30.974, S: 32.06, Cl: 35.45, Ar: 39.95, K: 39.098, Ca: 40.078,
  Cr: 51.996, Mn: 54.938, Fe: 55.845, Co: 58.933, Ni: 58.693, Cu: 63.546, Zn: 65.38, Br: 79.904, Ag: 107.87,
  Sn: 118.71, I: 126.9, Ba: 137.33, Au: 196.97, Hg: 200.59, Pb: 207.2,
};

export function run([formula = '']) {
  const stack = [0];
  if (!formula || formula.replace(/[A-Z][a-z]?\d*|\(|\)\d*/g, '')) throw new Error('expected a formula such as H2O');
  for (const [, element, count, open, times] of formula.matchAll(/([A-Z][a-z]?)(\d*)|(\()|\)(\d*)/g)) {
    if (open) stack.push(0);
    else if (element) {
      if (!Object.hasOwn(weights, element)) throw new Error(`unknown element ${element}`);
      stack[stack.length - 1] += weights[element] * Number(count || 1);
    } else {
      if (stack.length < 2) throw new Error('unbalanced brackets');
      const group = stack.pop();
      stack[stack.length - 1] += group * Number(times || 1);
    }
  }
  if (stack.length !== 1) throw new Error('unbalanced brackets');
  return `${Number(stack[0].toFixed(3))} g/mol`;
}
