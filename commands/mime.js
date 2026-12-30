export const description = 'MIME type of a file name';

const types = {
  css: 'text/css', csv: 'text/csv', gif: 'image/gif', html: 'text/html', jpg: 'image/jpeg', jpeg: 'image/jpeg',
  js: 'text/javascript', json: 'application/json', md: 'text/markdown', mp3: 'audio/mpeg', mp4: 'video/mp4',
  pdf: 'application/pdf', png: 'image/png', svg: 'image/svg+xml', txt: 'text/plain', wasm: 'application/wasm',
  webp: 'image/webp', xml: 'application/xml', zip: 'application/zip',
};

export function run(args) {
  const extension = args.join(' ').split('.').at(-1).toLowerCase();
  return Object.hasOwn(types, extension) ? types[extension] : 'application/octet-stream';
}
