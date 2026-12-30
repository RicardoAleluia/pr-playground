export const description = 'Distance in km between places: haversine <lat,lon> <lat,lon>';

const parse = (input) => {
  const [lat, lon, ...rest] = (input ?? '').split(',').map(Number);
  if (rest.length || !(Math.abs(lat) <= 90) || !(Math.abs(lon) <= 180)) throw new Error('expected places such as 38.72,-9.14');
  return [lat, lon].map((degrees) => (degrees * Math.PI) / 180);
};

export function run([from, to]) {
  const [[lat1, lon1], [lat2, lon2]] = [parse(from), parse(to)];
  const chord = Math.sin((lat2 - lat1) / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin((lon2 - lon1) / 2) ** 2;
  return String(Number((2 * 6371 * Math.asin(Math.min(1, Math.sqrt(chord)))).toFixed(1)));
}
