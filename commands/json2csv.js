export const description = 'Convert a JSON list of objects to CSV';

const cell = (value) => {
  const text = value === null || value === undefined ? '' : typeof value === 'object' ? JSON.stringify(value) : String(value);
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
};

export function run(args) {
  let rows;
  try {
    rows = JSON.parse(args.join(' '));
  } catch {
    throw new Error('invalid JSON');
  }
  if (!Array.isArray(rows) || !rows.length || !rows.every((row) => row && typeof row === 'object')) throw new Error('expected a list of objects');
  const header = [...new Set(rows.flatMap((row) => Object.keys(row)))];
  return [header.map(cell), ...rows.map((row) => header.map((name) => cell(row[name])))].map((row) => row.join(',')).join('\n');
}
