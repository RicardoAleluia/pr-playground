export const description = "Ohm's law from two values such as 12V 2A";

export function run(args) {
  const known = {};
  for (const arg of args) {
    const match = /^(\d+(?:\.\d+)?)(v|a|ohm|Ω)$/i.exec(arg);
    if (!match || !(Number(match[1]) > 0)) throw new Error('expected two values such as 12V 2A or 12V 6ohm');
    known[{ v: 'V', a: 'A' }[match[2].toLowerCase()] ?? 'ohm'] = Number(match[1]);
  }
  if (args.length !== 2 || Object.keys(known).length !== 2) throw new Error('expected two values such as 12V 2A or 12V 6ohm');
  const { V: volts, A: amps, ohm: ohms } = known;
  if (!volts) return `${Number((amps * ohms).toFixed(4))}V`;
  return amps ? `${Number((volts / amps).toFixed(4))}ohm` : `${Number((volts / ohms).toFixed(4))}A`;
}
