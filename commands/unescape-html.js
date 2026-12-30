export const description = 'Decode common HTML entities';

const chars = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" };

export function run(args) {
  const text = args.join(' ');
  return text.replace(/&(amp|lt|gt|quot|#39);/g, (entity) => chars[entity]);
}
