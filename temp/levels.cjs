var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// campusLevels.js
var campusLevels_exports = {};
__export(campusLevels_exports, {
  academyHill: () => academyHill,
  arcAt: () => arcAt,
  avenueGrade: () => avenueGrade,
  avenueX: () => avenueX,
  campusLevel: () => campusLevel,
  canteen: () => canteen,
  clinicLevel: () => clinicLevel,
  clinicStair: () => clinicStair,
  cornerStep: () => cornerStep,
  courtFoot: () => courtFoot,
  courts: () => courts,
  diningLevel: () => diningLevel,
  diningShift: () => diningShift,
  dormStep: () => dormStep,
  eastFlights: () => eastFlights,
  eastGate: () => eastGate,
  eastHeight: () => eastHeight,
  exercise: () => exercise,
  field: () => field,
  fieldLevel: () => fieldLevel,
  flowerFlights: () => flowerFlights,
  flowerV: () => flowerV,
  foreStairs: () => foreStairs,
  frame: () => frame,
  hillFlights: () => hillFlights,
  hillMiddle: () => hillMiddle,
  hillStart: () => hillStart,
  hillTop: () => hillTop,
  hillWing: () => hillWing,
  lawnHeight: () => lawnHeight,
  library: () => library,
  lowStand: () => lowStand,
  lowerCourt: () => lowerCourt,
  mediaDeck: () => mediaDeck,
  mediaFrame: () => mediaFrame,
  mediaGround: () => mediaGround,
  plazaStep: () => plazaStep,
  podium: () => podium,
  rimPath: () => rimPath,
  roundV: () => roundV,
  seniorGrade: () => seniorGrade,
  seniorPlate: () => seniorPlate,
  seniorRoad: () => seniorRoad,
  smooth: () => smooth,
  southRoad: () => southRoad,
  stairArc: () => stairArc,
  standAisle: () => standAisle,
  standStep: () => standStep,
  tread: () => tread,
  upperCourt: () => upperCourt,
  wingAt: () => wingAt,
  wingFlights: () => wingFlights,
  wingStair: () => wingStair
});
module.exports = __toCommonJS(campusLevels_exports);
function frame(x, z, a) {
  const c = Math.cos(a), s = Math.sin(a);
  return {
    x,
    z,
    a,
    c,
    s,
    at: (u, v) => [x + c * u + s * v, z - s * u + c * v],
    u: (X, Z) => c * (X - x) - s * (Z - z),
    v: (X, Z) => s * (X - x) + c * (Z - z)
  };
}
var academyHill = frame(302.35, -290.41, 0.0571);
var diningShift = [4, 2.31];
var canteen = frame(68.92 + diningShift[0], -263.01 + diningShift[1], 0.314);
var mediaFrame = frame(158.93, -150.34, -1.093);
var library = frame(247, -201.4, 0.398);
var lowerCourt = 3.86;
var upperCourt = 4.64;
var diningLevel = 5.96;
var clinicLevel = 9;
var mediaGround = 1.7;
var mediaDeck = 5.66;
var stairArc = { u: 3.55, v: 11.8, r: 6.15, half: 1.48, n: 24 };
var lawnHeight = 8.31;
var clinicStair = { x: 46.88, v: 68.7, n: 15, run: 0.338, landing: 1.34, half: 2.3 };
function arcAt(s, t, r = stairArc.r) {
  const a = t * Math.PI * 0.5;
  return [s * (stairArc.u + r * Math.cos(a)), stairArc.v - r * Math.sin(a)];
}
var avenueX = (w) => w < 167.6 ? 118.92 - (w - 99.8) * 0.2407 : 102.6 - (w - 167.6) * 0.25866;
var avenueGrade = (w) => 0.55 + 4.09 * clamp((w - 99.8) / 154.4);
var rimPath = (u, snap) => {
  const { x, n, run, landing } = clinicStair, d = run * n, k = u - x;
  return lowerCourt + (clinicLevel - lowerCourt) * 0.5 * (tread(k / d, n, snap) + tread((k - d - landing) / d, n, snap));
};
var courts = frame(68.92, -263.01, 0.406);
var exercise = frame(214.2, -234.15, -0.9952);
var dormStep = frame(153.91, -308.12, 0.56);
var plazaStep = frame(132.86, -36.32, 0);
var clamp = (t) => Math.max(0, Math.min(1, t));
var smooth = (x, a, b) => {
  let t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
var toward = (h, k, r) => h + (k - h) * r;
var hillStart = 10.6;
var hillMiddle = 17.53;
var hillWing = 20.05;
var hillTop = 22.402;
var hillFlights = [
  [38, 4.76, 14, hillStart, 12.91],
  [31.63, 4.76, 14, 12.91, 15.22],
  [25.26, 4.76, 14, 15.22, hillMiddle]
];
function tread(t, n, snap) {
  let v = clamp(t);
  return snap ? Math.ceil(v * n - 1e-6) / n : v;
}
function central(v, snap) {
  let h = hillStart;
  for (let [a, d, n, b, t] of hillFlights) {
    if (v <= a) h = toward(b, t, tread((a - v) / d, n, snap));
  }
  return h;
}
function slope(u, v, snap) {
  let h = central(v, snap);
  if (v >= 20.5) {
    const flank = hillStart + 3.7 * smooth(v, 39.5, 22);
    return toward(h, flank, smooth(u, 5.71, 6.15));
  }
  if (v >= 16) return toward(hillMiddle, hillWing, tread((u - 5.72) / 6.48, 15, snap));
  if (u > 12.19) return toward(hillWing, hillTop, tread((16 - v) / 5.88, 14, snap));
  return hillTop;
}
function campusLevel(x, z, h, snap) {
  if (x > 249 && x < 366 && z < -200) {
    const u = Math.abs(academyHill.u(x, z)), v = academyHill.v(x, z);
    if (u <= 48 && v < 87) {
      let k = slope(u, v, snap && u < 16.77);
      const broad = hillStart + (hillTop - hillStart) * smooth(v, 39, 6);
      k = toward(k, broad, smooth(u, 16.7, 22.12));
      h = toward(h, k, (1 - smooth(u, 24, 47)) * (1 - smooth(v, 55, 85)));
    }
  }
  const w = -z;
  if (x > 8 && x < 193 && w > 154 && w < 367) {
    const u = courts.u(x, z), v = courts.v(x, z);
    if (u > -31 && u < 86 && v < 118 && v > -75) {
      const f = smooth(u, -31, 4) * (1 - smooth(u, 76, 86)) * smooth(v, -75, -30) * (1 - smooth(v, 96, 118));
      const y = lowerCourt + (upperCourt - lowerCourt) * tread((43.59 - v) / 2.51, 5, snap && u >= 8 && u < 40.6);
      let ledge = toward(y, clinicLevel, smooth(u, 50.25, 58.68));
      const flanks = smooth(v, 18, 43) * (1 - smooth(v, 93, 111));
      if (Math.abs(v - clinicStair.v) < 3.97) ledge = toward(ledge, rimPath(u, snap && Math.abs(v - clinicStair.v) < 2.32), 1 - smooth(Math.abs(v - clinicStair.v), 2.31, 3.96));
      const back = toward(y, 10.6, smooth(u, 49.35, 69));
      h = toward(h, toward(back, ledge, flanks), f);
      if (v > 0 && v < 50 && u > 40.88 && u < 51.45) {
        const road = upperCourt + (lowerCourt - upperCourt) * smooth(v, 36.81, 47.63);
        h = toward(h, road, smooth(u, 40.88, 42.15) * (1 - smooth(u, 49.55, 51.45)) * smooth(v, 0, 7) * (1 - smooth(v, 48, 50)));
      }
    }
    if (u > 59.8 && u < 88.5 && v > 46 && v < 109) {
      const k = smooth(u, 59.8, 60.45) * (1 - smooth(u, 78.7, 88.5)) * smooth(v, 46, 58) * (1 - smooth(v, 96.3, 109));
      h = toward(h, clinicLevel, k);
    }
    const a = canteen.u(x, z), b = canteen.v(x, z);
    if (Math.abs(a) < 44 && b < 17) {
      const y = upperCourt + (diningLevel - upperCourt) * tread((3.86 - b) / 3.36, 8, snap && Math.abs(a) < 10.23);
      h = toward(h, y, (1 - smooth(Math.abs(a), 25.95, 44)) * smooth(b, -77, -57) * (1 - smooth(b, 3.87, 15.45)));
    }
  }
  if (x > 95 && x < 212 && w > 96 && w < 205) {
    const a = mediaFrame.u(x, z), u = Math.abs(a), v = mediaFrame.v(x, z);
    if (u < 31 && v > -30 && v < 58) {
      const f = (1 - smooth(u, 19, 30.5)) * smooth(v, -29, -3) * (1 - smooth(v, 39, 57));
      h = toward(h, mediaGround, f);
      if (snap) {
        const { u: k, v: l, r, half, n } = stairArc, d = u - k, e = l - v, q = d * d + e * e;
        if (u < k && v >= 3.94 && v <= 7.21) return mediaDeck;
        if (d >= 0 && e >= 0 && q >= (r - half - 0.01) ** 2 && q <= (r + half + 0.01) ** 2) {
          return toward(mediaGround, mediaDeck, tread(Math.atan2(e, d) * 2 / Math.PI, n, true));
        }
      }
    }
  }
  if (x > 93 && x < 149 && z < -130 && z > -199) h = flowerLevel(x, z, h, snap);
  if (x > 110 && x < 240 && z < -85 && z > -173) h = seniorPlate(x, z, h);
  if (w > 92 && w < 262 && x > 58 && x < 146) {
    const off = x - avenueX(w), side = off < 0 ? -off : off;
    const width = 11.57 - 2.15 * smooth(w, 164, 181) - (off > 0 ? 3.32 * smooth(w, 197, 221) : 0);
    const f = (1 - smooth(side, 4.21, width)) * smooth(w, 92, 99.73) * (1 - smooth(w, 254.2, 256.49));
    h = toward(h, avenueGrade(w), f);
  }
  if (x > 68 && x < 124 && w > 164 && w < 254) h = courtCorner(x, z, h, snap);
  if (x > 189 && x < 289 && w > 141 && w < 235) {
    const u = library.u(x, z), v = library.v(x, z);
    if (u > -48 && u < 27 && v > -28 && v < 51) {
      const grade = 10.6 + 1.22 * smooth(u, -3.6, -0.65);
      h = toward(h, grade, smooth(u, -48, -31) * (1 - smooth(u, 22, 27)) * smooth(v, -28, -9) * (1 - smooth(v, 30.6, 50.9)));
    }
  }
  if (x > 135 && x < 183 && z < -287 && z > -336) {
    const u = dormStep.u(x, z), v = Math.abs(dormStep.v(x, z));
    if (u > -8 && u < 21 && v < 8) {
      const k = 11.2 + 1.54 * tread(u / 12.79, 10, snap && v < 2.12);
      h = toward(h, k, (1 - smooth(v, 2.14, 7.7)) * smooth(u, -7.5, 0) * (1 - smooth(u, 12.79, 20.81)));
    }
  }
  if (x > 154 && x < 258 && z < -174 && z > -286) {
    const u = exercise.u(x, z), v = Math.abs(exercise.v(x, z));
    if (u >= -34.3 && u < -27.66 && v < 23.34) {
      const foot = 10.6 + 0.51 * tread((u + 33.38) / 1.29, 3, snap && v < 7.25);
      if (v < 7.23) h = toward(h, foot, smooth(u, -34.3, -33.38));
      else if (u >= -32.17 && snap && v < 22.22) {
        const a = tread((v - 7.22) / 4.32, 12, true), b = tread((v - 12.62) / 4.32, 12, true);
        h = 11.11 + (a + b) * 1.98;
      }
    }
  }
  if (x > 116 && x < 150 && z > -46 && z < -4) {
    const u = plazaStep.u(x, z), v = plazaStep.v(x, z);
    if (Math.abs(u) < 14 && v > -9 && v < 32) {
      const up = Math.abs(u) < 1.36 ? clamp((v + 4.86) / 5.8) : tread((v + 1.83) / 1.83, 4, snap && Math.abs(u) < 5.1);
      h = toward(h, 1.35 + up * 0.62, (1 - smooth(Math.abs(u), 6.97, 13)) * smooth(v, -8, -5) * (1 - smooth(v, 27.68, 32.43)));
    }
  }
  if (x > 201 && x < 426 && z > -151 && z < 13) h = eastLevel(x, z, h, snap);
  if (x > 198.18 && x < 227.36 && z > -146 && z < -55) {
    const f = smooth(x, 198.18, 199.396) * smooth(-z, 55, 65.53) * (1 - smooth(-z, 142.61, 145.98));
    h = toward(h, 7.15, f);
  }
  if (x > 276 && x < 536 && z < -84 && z > -315) h = athletics(x, z, h, snap);
  return h;
}
var eastGate = frame(310.36, -26.28, -0.01637);
var turns = [[225.46, -12.28], [228.56, -23.36], [238.67, -26.05], [243.22, -44.39]];
var wingFlights = turns.slice(1).map(([X, Z], i) => {
  const [x, z] = turns[i], d = Math.hypot(X - x, Z - z), n = [13, 11, 18][i], run = 0.411;
  const b = [0, 2.21, 4.08][i], t = [2.21, 4.08, 7.15][i];
  return { ...frame(x, z, Math.atan2(z - Z, X - x)), d, n, run, start: 0.5 * (d - n * run), b, t };
});
var wingStair = wingFlights[0];
function wingAt(x, z, snap = false) {
  let dist = Infinity, k = 0;
  for (let w of wingFlights) {
    const u = w.u(x, z), v = w.v(x, z), a = Math.max(0, -u, u - w.d), q = v * v + a * a;
    if (q >= dist) continue;
    dist = q;
    k = toward(w.b, w.t, tread((u - w.start) / (w.run * w.n), w.n, snap && q < 3.2761));
  }
  return [Math.sqrt(dist), k];
}
var podium = 1.86;
var roundV = -52.04;
var foreStairs = [-27.5, 33.8];
var eastFlights = Array.from({ length: 4 }, (_, i) => [-6.76 - i * 9.42, 0.364, 13, podium + (hillStart - podium) * i / 4, podium + (hillStart - podium) * (i + 1) / 4]);
function eastHeight(v, snap = false) {
  let y = podium;
  for (let [start, run, n, b, t] of eastFlights) if (v < start) y = toward(b, t, tread((start - v) / (run * n), n, snap));
  return y;
}
function eastLevel(x, z, h, snap) {
  const u = eastGate.u(x, z), v = eastGate.v(x, z), a = Math.abs(u);
  if (v > 37 || v < -123 || u < -104 || u > 113) return h;
  const verge = hillStart * (1 - smooth(v, -36, 13));
  const p = 1 - smooth(a, 7.7, 18);
  let y = toward(verge, eastHeight(v, snap && a < 7.46), p);
  if (u < 0) {
    y = toward(y, 7.15 * (1 - smooth(v, -28, 10.2)), smooth(a, 15.6, 52));
    y = toward(y, 8.31 + 2.29 * smooth(u, -23, -10.13), smooth(-v, 30, 52) * smooth(a, 7.58, 11));
    y = toward(y, 7.15, (1 - smooth(u, -72, -53)) * (1 - smooth(v, -16, 2)));
  }
  const inner = 1 - smooth(a, 14.22, 20.6);
  y = toward(y, eastHeight(v, snap && a < 7.46), smooth(v, -11.1, -6.7) * inner);
  const side = Math.min(Math.abs(u - foreStairs[0]), Math.abs(u - foreStairs[1]));
  const front = v <= 26.28 ? podium : 0;
  const band = smooth(u, -31.1, -24) * (1 - smooth(u, 30, 37.8));
  y = toward(y, front, band * smooth(v, 1.34, 10.7));
  if (side < 6.36 && v > 6) {
    const k = podium * tread((31.16 - v) / 4.84, 11, snap && side <= 3.74);
    y = toward(y, k, (1 - smooth(side, 3.8, 6.33)) * smooth(v, 6, 11.84));
  }
  if (u > 7.58 && v < -0.13) {
    const extent = 10.16 + 13.81 * smooth(v, -47, -20);
    const hillside = toward(eastHeight(v), hillStart, smooth(u, 7.58, extent));
    y = toward(y, hillside, 1 - smooth(v, -15.62, -0.13));
  }
  const w = (1 - smooth(u, 66, 112)) * smooth(u, -104, -89) * smooth(v, -122, -76) * (1 - smooth(v, 33.45, 36.84)) * (1 - (1 - smooth(u, -53, -39)) * (1 - smooth(v, -56, -38)));
  h = toward(h, y, w);
  if (u < -55 && v > -31 && v < 32) {
    const [distance, k] = wingAt(x, z, snap);
    h = toward(h, k, 1 - smooth(distance, 1.84, 6.68));
  }
  return h;
}
var flowerV = 24.17;
var flowerFlights = [[24.28, 0.419, 5, mediaGround, 2.53], [33.29, 0.405, 8, 2.53, lowerCourt]];
function flowerLevel(x, z, h, snap) {
  const u = -mediaFrame.u(x, z), v = Math.abs(mediaFrame.v(x, z) - flowerV);
  if (u < 9 || u > 52 || v > 14.71) return h;
  let k = mediaGround;
  for (let [start, run, n, b, t] of flowerFlights) if (u > start) k = toward(b, t, tread((u - start) / (run * n), n, snap && v <= 5.1));
  return toward(h, k, (1 - smooth(v, 5.12, 14.7)) * smooth(u, 9, 18) * (1 - smooth(u, 43.15, 51.95)));
}
var field = frame(407.2, -195.05, -0.4185012611700447);
var lowStand = frame(362.85, -149.4, -0.430357847993158);
var fieldLevel = hillStart - 8 * 0.338;
var standStep = { rows: 8, run: 0.448, start: -3.77, period: 23.8496986354, gap: 1.544 };
function standAisle(u) {
  const d = standStep.period;
  return Math.min(Math.abs(u), Math.abs(u - d), Math.abs(u + d)) < standStep.gap;
}
function athletics(x, z, h, snap) {
  const u = field.u(x, z), v = field.v(x, z), a = Math.abs(u);
  if (a > 105 || v > 69 || v < -79) return h;
  const k = lowStand.u(x, z), w = lowStand.v(x, z);
  const edge = smooth(Math.abs(k), 47.69, 52.94), { start, run, rows } = standStep;
  const flight = tread((w - start) / (2 * run * rows), 2 * rows, snap && standAisle(k));
  let t = toward(flight, smooth(w, -5.95, 5.42), edge);
  const y = toward(fieldLevel, hillStart, t);
  return toward(h, y, (1 - smooth(a, 90.28, 104.93)) * smooth(v, -78.82, -66.93) * (1 - smooth(v, 65.4, 68.97)));
}
var seniorRoad = frame(118.9, -99.8, Math.atan2(50.6, 98.4));
function seniorGrade(t) {
  const a = 3.1, b = 88.7, r = 13, x = Math.min(b - a, Math.max(t - a, 0)), s = (7.15 - 0.55) / (b - a - r);
  return 0.55 + s * (x < r ? x * x / (2 * r) : x > b - a - r ? b - a - r - (b - a - x) ** 2 / (2 * r) : x - r / 2);
}
function seniorPlate(x, z, h) {
  const u = seniorRoad.u(x, z), v = seniorRoad.v(x, z);
  if (u > -7 && u < 120 && v > -14 && v < 14) {
    const outer = v < 0 ? 7.52 : 4.37 + 7.9 * smooth(u, 4.95, 13.27);
    const f = smooth(u, -7, 0) * (1 - smooth(u, 110.8, 119.9)) * (1 - smooth(Math.abs(v), 3.79, outer));
    h = toward(h, seniorGrade(u), f);
  }
  return h;
}
var southRoad = frame(102.6, -167.6, Math.atan(0.25866));
var cornerStep = { u: 4.61, v: -4.74, n: 8, run: 0.422, w: 13.11, back: -28.44 };
var courtFoot = (v) => avenueGrade(-southRoad.at(cornerStep.u, Math.min(v, cornerStep.v))[1]);
function courtCorner(x, z, h, snap) {
  const u = southRoad.u(x, z), v = southRoad.v(x, z), k = cornerStep;
  if (u < -18 || u > 18 || v > 1 || v < -81) return h;
  if (u < -3.8) {
    const side = avenueGrade(-z) + 0.087;
    h = toward(h, side, smooth(-u, 3.84, 4.83) * (1 - smooth(-u, 11, 17.7)) * (1 - smooth(v, -6, 1)) * smooth(v, -61, -39));
  }
  if (u < 4.34 || v < k.back - 5 || v > k.v + 3.4) return h;
  const d = Math.min(u - k.u, k.v - v);
  const b = courtFoot(v);
  const y = toward(b, lowerCourt, tread(d / (k.run * k.n), k.n, snap && d > 0 && u <= k.w && v > k.back));
  const f = (1 - smooth(u, k.w, 17.85)) * smooth(u, 4.34, k.u) * smooth(-v, -k.v - 3.36, -k.v) * smooth(v, k.back - 5, k.back);
  return toward(h, y, f);
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  academyHill,
  arcAt,
  avenueGrade,
  avenueX,
  campusLevel,
  canteen,
  clinicLevel,
  clinicStair,
  cornerStep,
  courtFoot,
  courts,
  diningLevel,
  diningShift,
  dormStep,
  eastFlights,
  eastGate,
  eastHeight,
  exercise,
  field,
  fieldLevel,
  flowerFlights,
  flowerV,
  foreStairs,
  frame,
  hillFlights,
  hillMiddle,
  hillStart,
  hillTop,
  hillWing,
  lawnHeight,
  library,
  lowStand,
  lowerCourt,
  mediaDeck,
  mediaFrame,
  mediaGround,
  plazaStep,
  podium,
  rimPath,
  roundV,
  seniorGrade,
  seniorPlate,
  seniorRoad,
  smooth,
  southRoad,
  stairArc,
  standAisle,
  standStep,
  tread,
  upperCourt,
  wingAt,
  wingFlights,
  wingStair
});
