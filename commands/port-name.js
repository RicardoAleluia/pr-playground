export const description = 'Usual service of a TCP port';

const names = {
  20: 'ftp-data', 21: 'ftp', 22: 'ssh', 23: 'telnet', 25: 'smtp', 53: 'dns', 80: 'http', 110: 'pop3', 123: 'ntp', 143: 'imap',
  389: 'ldap', 443: 'https', 465: 'smtps', 587: 'submission', 636: 'ldaps', 993: 'imaps', 995: 'pop3s', 1433: 'sql server',
  3306: 'mysql', 3389: 'rdp', 5432: 'postgresql', 5672: 'amqp', 6379: 'redis', 8080: 'http-alt', 9200: 'elasticsearch', 27017: 'mongodb',
};

export function run([input]) {
  const port = Number(input);
  if (!Number.isInteger(port) || port < 1 || port > 65_535) throw new Error('expected a port from 1 to 65535');
  return names[port] ?? 'unknown';
}
