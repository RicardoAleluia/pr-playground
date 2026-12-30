export const description = 'Show the bytes of text in rows of 16';

export function run(args) {
  const bytes = Buffer.from(args.join(' '));
  const rows = [];
  for (let start = 0; start < bytes.length; start += 16) {
    const row = [...bytes.subarray(start, start + 16)];
    const hex = row.map((byte) => byte.toString(16).padStart(2, '0')).join(' ').padEnd(47);
    const text = row.map((byte) => (byte > 31 && byte < 127 ? String.fromCharCode(byte) : '.')).join('');
    rows.push(`${start.toString(16).padStart(4, '0')}  ${hex}  ${text}`);
  }
  return rows.join('\n');
}
