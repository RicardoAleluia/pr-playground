export const description = 'Turn text upside down';

const plain = 'abcdefghijklmnopqrstuvwxyz.,!?\'()';
const turned = [...'ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz˙\'¡¿,)('];

export function run(args) {
  return [...args.join(' ').toLowerCase()]
    .reverse()
    .map((char) => turned[plain.indexOf(char)] ?? char)
    .join('');
}
