export const description = 'Escape HTML special characters';

const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function run(args) {
  const text = args.join(' ');
  return text.replace(/[&<>"']/g, (char) => entities[char]);
}
