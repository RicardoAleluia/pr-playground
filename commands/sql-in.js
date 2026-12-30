export const description = 'Build an SQL IN list from values';

export function run(args) {
  if (!args.length) throw new Error('expected one or more values');
  return `(${args.map((arg) => (/^(?:0|-?[1-9]\d*)$/.test(arg) ? arg : `'${arg.replaceAll("'", "''")}'`)).join(', ')})`;
}
