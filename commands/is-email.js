export const description = 'Check whether text looks like an email address';

export function run([input]) {
  const pattern = /^[\w!#$%&'*+/=?^`{|}~-]+(?:\.[\w!#$%&'*+/=?^`{|}~-]+)*@(?:[a-z\d](?:[a-z\d-]*[a-z\d])?\.)+[a-z]{2,}$/i;
  return pattern.test(input ?? '') ? 'yes' : 'no';
}
