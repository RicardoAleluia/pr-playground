export const description = "Convert a height such as 5'11 to centimetres";

export function run(args) {
  const match = /^(\d+)(?:'|ft|\s)\s*(\d+(?:\.\d+)?)?(?:"|in|'')?$/.exec(args.join(' ').trim());
  if (!match) throw new Error("expected a height such as 5'11 or 5 11");
  return String(Number(((Number(match[1]) * 12 + Number(match[2] ?? 0)) * 2.54).toFixed(2)));
}
