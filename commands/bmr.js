export const description = 'Daily calories at rest: bmr <male|female> <kg> <cm> <age>';

export function run([sex, ...rest]) {
  const [weight, height, age] = rest.map(Number);
  if (!['male', 'female'].includes(sex) || ![weight, height, age].every((value) => value > 0)) throw new Error('expected <male|female> <kg> <cm> <age>');
  return String(Math.round(10 * weight + 6.25 * height - 5 * age + (sex === 'male' ? 5 : -161)));
}
