export const description = 'Build an HTTP Basic header: basic-auth <user> <password>';

export function run([user, password]) {
  if (!user || password === undefined || user.includes(':')) throw new Error('expected <user> <password>, with no colon in the user');
  return `Authorization: Basic ${Buffer.from(`${user}:${password}`).toString('base64')}`;
}
