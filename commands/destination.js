export const description = 'Place reached: destination <lat,lon> <bearing> <km>';

export function run([start, heading, distance]) {
  const [lat, lon, ...rest] = (start ?? '').split(',').map(Number);
  const [bearing, length] = [(Number(heading) * Math.PI) / 180, Number(distance) / 6371];
  if (rest.length || !(Math.abs(lat) <= 90) || !(Math.abs(lon) <= 180) || !Number.isFinite(bearing) || !(length >= 0)) throw new Error('expected <lat,lon> <bearing> <km>');
  const [phi, lambda] = [lat, lon].map((degrees) => (degrees * Math.PI) / 180);
  const target = Math.asin(Math.sin(phi) * Math.cos(length) + Math.cos(phi) * Math.sin(length) * Math.cos(bearing));
  const turn = Math.atan2(Math.sin(bearing) * Math.sin(length) * Math.cos(phi), Math.cos(length) - Math.sin(phi) * Math.sin(target));
  const east = ((((lambda + turn) * 180) / Math.PI + 540) % 360) - 180;
  return [(target * 180) / Math.PI, east].map((value) => Number(value.toFixed(4)) + 0).join(',');
}
