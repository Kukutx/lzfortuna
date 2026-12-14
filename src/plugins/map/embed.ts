// The OpenStreetMap embed for a point: a bounding box around it at a zoom
// level, with a marker. Pure, so the tests check the address.

/** Degrees of longitude a 600px-wide map shows at a zoom level. */
function span(zoom: number) {
  return (600 / 256) * (360 / 2 ** zoom);
}

export function embedUrl(latitude: number, longitude: number, zoom = 16) {
  const half = span(zoom) / 2;
  // Latitude degrees shrink towards the poles; keep the box roughly square.
  const halfLat = half * Math.cos((latitude * Math.PI) / 180) * 0.75;
  const round = (value: number) => Number(value.toFixed(6));
  const bbox = [
    round(longitude - half),
    round(latitude - halfLat),
    round(longitude + half),
    round(latitude + halfLat),
  ].join(",");
  return `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${encodeURIComponent(`${latitude},${longitude}`)}`;
}
