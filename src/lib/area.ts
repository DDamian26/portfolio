/**
 * Where we film, drawn to scale. Lines are in km east and north of the centre of Warsaw.
 *
 * The travel zone is not drawn by hand. It is worked out from the city limits and `radiusKm` in
 * src/config/site.ts, so changing that one number redraws the map and changes every answer on it.
 * All distances are straight lines from the city limits.
 *
 * Sources: the city limits and the rivers are from OpenStreetMap (openstreetmap.org/copyright)
 * through Overture Maps, release 2026-12-16, simplified to about 200 m. The positions of the towns
 * are from GeoNames (geonames.org).
 */
import { toOutline, type Pt } from './geo';

const read = (s: string): Pt[] => s.trim().split(/\s+/).map((p) => p.split(',').map(Number) as unknown as Pt);

const CITY = read(`
  -7.9,10.2 -8.3,9.3 -9.3,9.5 -9,8.8 -9.3,7.7 -9.3,5.6 -8.9,5.5 -9.1,3.9 -10.1,2.3 -8.3,1.9 -8.1,1.1
  -8.4,0.3 -9.5,-0.1 -9.4,-1.5 -9.6,-2.3 -10.9,-2.9 -10.6,-4.7 -9.9,-4.3 -9.9,-5.2 -7.8,-5.2 -6.6,-4.9
  -6.9,-5.6 -6.4,-5.8 -6,-7.1 -4,-8.2 -3.6,-8.9 -1.9,-10.1 -2.2,-11.3 -2,-11.8 -1.6,-11.8 -1.9,-13.1
  -1.7,-14 1.6,-13.7 2.1,-13 4.6,-14.7 5.3,-14 6.2,-13.8 6,-13.5 7.5,-12.2 8,-11.4 8.4,-11.8 8.7,-10.8
  9.7,-10 9.7,-9.6 12,-8.8 13.8,-8.7 15.2,-7.9 16.6,-9.2 17.1,-8.5 16.5,-8 17.1,-6.9 17.6,-6.8 17.4,-6.3
  17.7,-6.4 16.9,-5.2 17.3,-4.9 15.5,-3.8 16.3,-3 16.2,-2.5 17,-2.2 16.2,-0.8 16.5,1 15.5,0.7 15.4,1.7
  16.5,1.8 16.2,3.7 11.4,3 11.8,4.1 10.8,5.3 10.7,6.8 9.3,5.5 6.3,4.9 6,6.1 4.9,8.1 4.5,10.3 5.3,10.5
  4.7,12.6 5,12.7 4.2,15.3 2.5,14.7 2.2,14.9 1.3,14.7 1,15.1 0.8,14.2 0.1,14.1 -0.2,14.2 -0.4,14.9
  -2.8,14.4 -3.1,15.4 -4.6,15.2 -5,14.7 -5.3,14.8 -5,14.3 -6,14.4 -6.8,13.7 -5.9,12.3 -6.1,10.5
`);
const RIVERS = {
  vistula: read(`
  28.6,-50 28.1,-48.1 24,-44.4 22.2,-44.1 20.1,-43.2 18.6,-41.1 18,-39.5 15.6,-36.8 15.4,-34.6 17.5,-32.3
  18.5,-29.7 17.7,-28.6 16.2,-27.7 14.4,-25.9 14.7,-22.8 14,-20.3 12.8,-18.4 13.6,-16.5 13.4,-14.2
  11.4,-12 10.8,-10.4 9.9,-9.6 9.8,-8.7 9,-8 8.5,-6.3 6.7,-5 5.8,-1.8 2.7,-0.7 0.1,2.9 -1.1,6.4 -3.4,7.7
  -5.6,10.2 -6.1,12.7 -6.9,14 -7.2,15.7 -7.6,16.2 -8.6,16.6 -12,16.3 -13.1,16.5 -14.3,18.3 -17.9,19.6
  -19.9,19.8 -20.9,20.5 -21.7,21.9 -23.1,22.3 -23.8,22.2 -26.6,20.9 -27.6,21.2 -28.4,22 -30.3,22.4
  -34.1,21.7 -38.5,19.6 -40,18.2 -41.7,17.2 -47,18
`),
  narew: read(`
  5,51 5.4,47 6.4,46 6.1,45 6.8,44 7.8,40.8 7.4,39.1 6,38.4 4.9,35.6 4.6,30.6 2.6,25.7 1.6,25.1 0.3,25.3
  -5.2,28.8 -7,28.9 -8.8,28.3 -10.9,28.8 -16.6,26.9 -17.1,26.3 -17.1,24.2 -17.5,23.9 -19.1,23.8 -20,22.8
  -21.5,23.1 -23.8,22.2
`),
  bug: read(`
  52,48.4 49.1,47.6 48.9,45.9 47.1,45.9 45.8,44.6 45.7,43.4 42.4,42.7 41.9,41.4 40.1,41.5 40.2,42.5
  40.9,42.9 39.4,42.9 39.4,43.9 38,43.3 38,42.3 37.1,41.3 35.8,42.2 34,41 30.8,40.4 28,36.7 26.3,36
  25.5,34.3 24.1,34.5 22.2,33.1 19.9,33.8 18.5,33.4 14.4,33.8 11.1,33.1 10.5,30.9 9.5,32.1 7.9,32.2
  4.6,30.6
`),
};

/** The centre (longitude, latitude) and the size of a degree there, in km. */
const CENTRE = [21.0122, 52.2297] as const;
const DEGREE = [68.183, 111.2] as const;

/** Every place the map can name, for the list and for the marker: name, longitude, latitude. */
const PLACES: readonly (readonly [name: string, lon: number, lat: number])[] = [
  ['Błonie', 20.6171, 52.1985],
  ['Brwinów', 20.7170, 52.1427],
  ['Dębe Wielkie', 21.4433, 52.1996],
  ['Garwolin', 21.6147, 51.8975],
  ['Góra Kalwaria', 21.2154, 51.9765],
  ['Grodzisk Mazowiecki', 20.6337, 52.1039],
  ['Grójec', 20.8676, 51.8625],
  ['Halinów', 21.3551, 52.2288],
  ['Izabelin', 20.8173, 52.2999],
  ['Jabłonna', 20.9174, 52.3788],
  ['Józefosław', 21.0463, 52.1005],
  ['Józefów', 21.2359, 52.1371],
  ['Karczew', 21.2496, 52.0765],
  ['Kobyłka', 21.1959, 52.3395],
  ['Kołbiel', 21.4815, 52.0643],
  ['Konstancin-Jeziorna', 21.1176, 52.0938],
  ['Legionowo', 20.9266, 52.4015],
  ['Lesznowola', 20.9348, 52.0909],
  ['Łomianki', 20.8860, 52.3341],
  ['Marki', 21.1047, 52.3207],
  ['Michałowice', 20.8809, 52.1743],
  ['Milanówek', 20.6715, 52.1188],
  ['Mińsk Mazowiecki', 21.5725, 52.1793],
  ['Mszczonów', 20.5208, 51.9742],
  ['Nadarzyn', 20.8078, 52.0944],
  ['Nasielsk', 20.8055, 52.5889],
  ['Nieporęt', 21.0321, 52.4315],
  ['Nowy Dwór Mazowiecki', 20.7165, 52.4302],
  ['Otwock', 21.2613, 52.1058],
  ['Ożarów Mazowiecki', 20.7972, 52.2104],
  ['Piaseczno', 21.0240, 52.0814],
  ['Piastów', 20.8395, 52.1844],
  ['Pilawa', 21.5309, 51.9594],
  ['Podkowa Leśna', 20.7266, 52.1224],
  ['Prażmów', 20.9548, 51.9404],
  ['Pruszków', 20.8121, 52.1707],
  ['Radzymin', 21.1841, 52.4159],
  ['Raszyn', 20.9226, 52.1560],
  ['Serock', 21.0691, 52.5104],
  ['Stare Babice', 20.8340, 52.2603],
  ['Sulejówek', 21.2690, 52.2522],
  ['Tarczyn', 20.8339, 51.9820],
  ['Tłuszcz', 21.4356, 52.4306],
  ['Wiązowna', 21.2915, 52.1706],
  ['Wieliszew', 20.9683, 52.4513],
  ['Wołomin', 21.2421, 52.3401],
  ['Wyszków', 21.4584, 52.5928],
  ['Zakroczym', 20.6121, 52.4335],
  ['Ząbki', 21.1054, 52.2927],
  ['Zielonka', 21.1602, 52.3038],
  ['Żyrardów', 20.4460, 52.0488],
];

type Side = 'top' | 'right' | 'bottom' | 'left';
/**
 * The places labelled on the map, and the side of the dot the label stands on.
 * `narrow`: the side on a phone, where the labels are larger against the map. `wide`: left out there.
 * `tight`: left out on the smallest phones only.
 */
const LABELS: Readonly<Record<string, { side: Side; narrow?: Side; text?: string; wide?: true; tight?: true }>> = {
  Legionowo: { side: 'left', narrow: 'top' },
  Marki: { side: 'top' },
  Wołomin: { side: 'right', tight: true },
  Otwock: { side: 'right' },
  Piaseczno: { side: 'bottom' },
  Pruszków: { side: 'left', narrow: 'bottom' },
  Łomianki: { side: 'left' },
  Grójec: { side: 'right' },
  Wyszków: { side: 'left', wide: true },
  Żyrardów: { side: 'right', wide: true },
  'Mińsk Mazowiecki': { side: 'right', text: 'Mińsk Maz.', wide: true },
  'Góra Kalwaria': { side: 'left', wide: true },
  Garwolin: { side: 'left', wide: true },
};

/** The drawing is a square of this many units. */
const SIZE = 1000;
/** Ground shown around the travel zone, in km. */
const MARGIN = 11;

/** The bearings from one to another in steps of 3 degrees (0 is north, 90 east). */
const bearings = (from: number, to: number) => Array.from({ length: Math.abs(to - from) / 3 + 1 }, (_, i) => from + i * 3 * Math.sign(to - from));
const polar = (r: number, bearing: number): Pt => {
  const a = (bearing * Math.PI) / 180;
  return [r * Math.sin(a), r * Math.cos(a)];
};

/** How far from the centre, on one bearing, the line `km` beyond the city limits runs. */
function reach(km: number, bearing: number): number {
  let near = 0;
  let far = km + 60;
  for (let k = 0; k < 24; k++) {
    const r = (near + far) / 2;
    const o = toOutline(CITY, ...polar(r, bearing));
    if (o.inside || o.d <= km) near = r;
    else far = r;
  }
  return near;
}

/** The baseline of a curved label: the edge of the zone with its bends averaged out, so the letters sit evenly, and at least 1 km clear of it. */
function baseline(km: number, from: number, to: number): Pt[] {
  const all = bearings(from, to);
  const calm = all.map((b) => bearings(b - 30, b + 30).reduce((sum, v) => sum + reach(km, v) / 21, 0));
  const half = (from + to) / 2;
  const clear = 1 + Math.max(...all.map((b, i) => (Math.abs(b - half) < 45 ? reach(km, b) - calm[i]! : 0)));
  return all.map((b, i) => polar(calm[i]! + clear, b));
}

export function travelMap(km: number) {
  const zone = bearings(0, 357).map((b) => polar(reach(km, b), b));
  const span = (i: 0 | 1) => [Math.min(...zone.map((p) => p[i])), Math.max(...zone.map((p) => p[i]))] as const;
  const [w, e] = span(0);
  const [s, n] = span(1);
  const half = Math.max(e - w, n - s) / 2 + MARGIN;
  const unit = SIZE / (2 * half);
  const at = ([x, y]: Pt): Pt => [(x - (w + e) / 2 + half) * unit, ((n + s) / 2 + half - y) * unit];
  const num = (v: number) => String(Math.round(v * 10) / 10);
  const path = (line: readonly Pt[]) => `M${line.map((p) => at(p).map(num).join(' ')).join('L')}`;
  return {
    size: SIZE,
    /** Units per km. */
    unit: Math.round(unit * 1000) / 1000,
    city: `${path(CITY)}Z`,
    zone: `${path(zone)}Z`,
    river: path(RIVERS.vistula),
    streams: path(RIVERS.narew) + path(RIVERS.bug),
    /** Baselines for the two curved labels: over the top of the zone and under it, both read from left to right. */
    over: path(baseline(km, -90, 99)),
    under: path(baseline(km, 261, 99)),
    centre: at([0, 0]).map(num) as [string, string],
    places: PLACES.flatMap(([name, lon, lat]) => {
      const [x, y] = at([(lon - CENTRE[0]) * DEGREE[0], (lat - CENTRE[1]) * DEGREE[1]]);
      const shown = [x, y].every((v) => v > 0 && v < SIZE);
      return shown ? [{ name, x: num(x), y: num(y), label: LABELS[name] }] : [];
    }),
  };
}
