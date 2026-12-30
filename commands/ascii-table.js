export const description = 'Print the printable ASCII characters with their codes';

export function run() {
  const cells = Array.from({ length: 95 }, (_, index) => `${String(index + 32).padStart(3)} ${String.fromCharCode(index + 32)}`);
  return Array.from({ length: 16 }, (_, row) => cells.filter((_cell, index) => index % 16 === row).join('   ')).join('\n');
}
