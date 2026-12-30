export const description = 'Geohash of a place: geohash <lat,lon> [length]';

export function run([input, size = '9']) {
  const [lat, lon, ...rest] = (input ?? '').split(',').map(Number);
  const length = Number(size);
  if (rest.length || !(Math.abs(lat) <= 90) || !(Math.abs(lon) <= 180) || !Number.isInteger(length) || length < 1 || length > 12) throw new Error('expected <lat,lon> [length from 1 to 12]');
  const ranges = [[-180, 180], [-90, 90]];
  let bits = '';
  while (bits.length < length * 5) {
    const axis = bits.length % 2;
    const middle = (ranges[axis][0] + ranges[axis][1]) / 2;
    const above = [lon, lat][axis] >= middle;
    ranges[axis][above ? 0 : 1] = middle;
    bits += above ? '1' : '0';
  }
  return bits.match(/.{5}/g).map((part) => '0123456789bcdefghjkmnpqrstuvwxyz'[Number.parseInt(part, 2)]).join('');
}
