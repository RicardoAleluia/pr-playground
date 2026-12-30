export const description = 'Photon energy in electronvolts: photon-energy <nanometres>';

export function run([input]) {
  const nanometres = Number(input);
  if (!(nanometres > 0)) throw new Error('expected a positive <nanometres>');
  return String(Number((1239.841984 / nanometres).toPrecision(6)));
}
