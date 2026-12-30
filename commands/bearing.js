export const description = 'Compass bearing in degrees: bearing <lat,lon> <lat,lon>';

const parse = (input) => {
  const [lat, lon, ...rest] = (input ?? '').split(',').map(Number);
  if (rest.length || !(Math.abs(lat) <= 90) || !(Math.abs(lon) <= 180)) throw new Error('expected places such as 38.72,-9.14');
  return [lat, lon].map((degrees) => (degrees * Math.PI) / 180);
};

export function run([from, to]) {
  const [[lat1, lon1], [lat2, lon2]] = [parse(from), parse(to)];
  const east = Math.sin(lon2 - lon1) * Math.cos(lat2);
  const north = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(lon2 - lon1);
  return String(Number((((Math.atan2(east, north) * 180) / Math.PI + 360) % 360).toFixed(1)));
}
