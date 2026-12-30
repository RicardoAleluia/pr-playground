export const description = 'Encode text as Ascii85';

export function run(args) {
  const bytes = Buffer.from(args.join(' '));
  let output = '';
  for (let start = 0; start < bytes.length; start += 4) {
    const block = bytes.subarray(start, start + 4);
    let value = Buffer.concat([block, Buffer.alloc(4 - block.length)]).readUInt32BE();
    let digits = '';
    for (let index = 0; index < 5; index += 1) {
      digits = String.fromCharCode((value % 85) + 33) + digits;
      value = Math.floor(value / 85);
    }
    output += block.length === 4 && digits === '!!!!!' ? 'z' : digits.slice(0, block.length + 1);
  }
  return output;
}
