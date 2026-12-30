export const description = 'Weight in kg on another planet: weight-on <planet> <kilograms>';

const gravity = { mercury: 3.7, venus: 8.87, moon: 1.62, mars: 3.72, jupiter: 24.79, saturn: 10.44, uranus: 8.87, neptune: 11.15 };

export function run([planet = '', input]) {
  const name = planet.toLowerCase();
  const weight = Number(input);
  if (!Object.hasOwn(gravity, name) || !(weight > 0)) throw new Error(`expected <${Object.keys(gravity).join('|')}> <kilograms>`);
  return String(Number(((weight * gravity[name]) / 9.80665).toFixed(2)));
}
