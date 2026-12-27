/* Təpəli yol oyununun fizikası (görüntüsü components/shop/Game.tsx-dədir).
   Ölçülər metr və saniyə ilədir, y yuxarı artır, müsbət bucaq burnun qalxmasıdır.
   Skuter şəklində 100 vahid 1 metrdir. */

export const STEP = 1 / 240;
/** Skuter şəklində ağırlıq mərkəzi */
export const CENTER = { x: 248, y: 312 };
export const WHEEL = 0.385;
/** Məhsulun və yanacaq qabının radiusu */
export const PRIZE = 0.68;

const GRAVITY = 14;
const INERTIA = 1.3;
/** Mühərrik təkəri bu sürətə qədər itələyir */
const TOP_SPEED = 15, PULL = 15.5, BACK = 7, STOP = 13;
const GRIP = 1.7;
/** Havada qaz burnu qaldırır, əyləc endirir */
const TWIST = 13;
/** Amortizator: tam açıq vəziyyətdə təkərin yeri, gedişi, sərtliyi */
const OPEN = -0.5, TRAVEL = 0.26, STIFF = 72, DAMP = 6.5;
/** Dolu bak qaz basılı olanda neçə saniyəyə boşalır */
const TANK = 24;

const at = (x: number, y: number) => [(x - CENTER.x) / 100, (CENTER.y - y) / 100] as const;
const AXLES = [at(150, 0)[0], at(354, 0)[0]];
const HEAD = { spot: at(240, 110), r: 0.48 };
/** Yerə toxunanda skuteri saxlayan nöqtələr: çanta, güzgü, fara */
const EDGES = [at(52, 138), at(54, 248), at(340, 140), at(360, 226)];

type Prize = { x: number; y: number; taken: boolean };
export type Ride = {
  x: number; y: number; a: number; vx: number; vy: number; va: number;
  /** Arxa və ön təkər: amortizatorun sıxılması, fırlanma bucağı, yerə dəyib-dəyməməsi */
  wheels: { squeeze: number; turn: number; speed: number; down: boolean }[];
  fuel: number;
  goods: Prize[];
  cans: Prize[];
  got: number;
  /** Tam çevrilib təkər üstə düşmələrin sayı */
  flips: number;
  far: number;
  /** Arxa təkər yerində fırlanır */
  slip: boolean;
  end: "" | "yixildi" | "yanacaq";
  /** Oyun bitəndən, ya da yanacaqsız qalandan keçən vaxt */
  rest: number;
  /** Təkərlər sonuncu dəfə yerdə olanda skuterin tam dövrələri, radianla */
  level: number;
  knots: { x: number; y: number }[];
  random: () => number;
  nextCan: number;
  nextGoods: number;
};
export type Pedals = { gas: boolean; brake: boolean };

const dice = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
};

/** Yol düyünlərdən keçir, aralarında hamar enib-qalxır. Solda qayıtmağa imkan verməyən yamac var. */
export function newRide(seed: number): Ride {
  const r: Ride = {
    x: 0, y: 0, a: 0, vx: 0, vy: 0, va: 0,
    wheels: AXLES.map(() => ({ squeeze: 0.1, turn: 0, speed: 0, down: true })),
    fuel: 1, goods: [], cans: [], got: 0, flips: 0, far: 0, slip: false, end: "", rest: 0, level: 0,
    knots: [{ x: -60, y: 60 }, { x: -9, y: 0 }, { x: 7, y: 0 }], random: dice(seed), nextCan: 48, nextGoods: 9,
  };
  r.y = -OPEN - 0.1 + WHEEL;
  extend(r, 80);
  return r;
}

const find = (r: Ride, x: number) => {
  let lo = 0, hi = r.knots.length - 2;
  while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (r.knots[mid].x <= x) lo = mid; else hi = mid - 1; }
  return lo;
};
export function height(r: Ride, x: number) {
  const i = find(r, x), a = r.knots[i], b = r.knots[i + 1], t = Math.min(1, Math.max(0, (x - a.x) / (b.x - a.x)));
  return a.y + (b.y - a.y) * t * t * (3 - 2 * t);
}
export function slope(r: Ride, x: number) {
  const i = find(r, x), a = r.knots[i], b = r.knots[i + 1], t = Math.min(1, Math.max(0, (x - a.x) / (b.x - a.x)));
  return (6 * t * (1 - t) * (b.y - a.y)) / (b.x - a.x);
}

/** Yolu, yanacağı və məhsulları x nöqtəsinə qədər hazırlayır. Uzaqlaşdıqca təpələr dikəlir. */
export function extend(r: Ride, x: number) {
  const { knots, random } = r;
  let up = knots.length > 3 ? knots.at(-1)!.y > knots.at(-2)!.y : false;
  while (knots.at(-1)!.x < x + 20) {
    const from = knots.at(-1)!, hard = Math.min(1, from.x / 320);
    if (hard > 0.12 && random() < 0.16) {
      // Kiçik kələ-kötür
      for (let k = 0; k < 4; k++) knots.push({ x: knots.at(-1)!.x + 1.7, y: from.y + (k % 2 ? 0 : 0.4 + 0.3 * hard) });
      continue;
    }
    // Bəzən eyni istiqamətdə davam edir, onda pillə alınır
    if (random() > 0.22) up = !up;
    const wide = 4 + random() * 5, steep = (0.45 + 0.52 * hard) * (0.5 + 0.5 * random());
    knots.push({ x: from.x + wide, y: from.y + ((up ? 1 : -1) * steep * wide) / 1.5 });
  }
  const edge = knots.at(-2)!.x;
  while (r.nextCan < edge - 4) {
    r.cans.push({ x: r.nextCan, y: height(r, r.nextCan) + 1, taken: false });
    r.nextCan += Math.min(150, 72 + r.cans.length * 10) + random() * 10;
  }
  while (r.nextGoods < edge - 8) {
    const count = 3 + Math.floor(random() * 2), lift = random() < 0.35 ? 1.3 : 0;
    for (let k = 0; k < count; k++) {
      const gx = r.nextGoods + k * 1.8;
      // Yanacaq qabının üstünə düşməsin
      if (r.cans.some((c) => Math.abs(c.x - gx) < 1.8) || Math.abs(r.nextCan - gx) < 1.8) continue;
      r.goods.push({ x: gx, y: height(r, gx) + 1 + lift * Math.sin((Math.PI * (k + 0.5)) / count), taken: false });
    }
    r.nextGoods += count * 1.8 + 7 + random() * 12;
  }
}

/** Bir addım (STEP saniyə) */
export function step(r: Ride, pedals: Pedals) {
  const dt = STEP, live = !r.end;
  const gas = live && pedals.gas && r.fuel > 0, brake = live && pedals.brake;
  const cos = Math.cos(r.a), sin = Math.sin(r.a);
  let fx = 0, fy = -GRAVITY, turn = 0;
  let down = 0;
  r.slip = false;

  r.wheels.forEach((w, i) => {
    const u = AXLES[i];
    // Amortizator təkəri yola dəyənə qədər sıxır
    let s = 0, gap = 0, nx = 0, ny = 1, px = 0, py = 0;
    for (let k = 0; k < 4; k++) {
      px = r.x + u * cos - (OPEN + s) * sin;
      py = r.y + u * sin + (OPEN + s) * cos;
      const m = slope(r, px), len = Math.hypot(m, 1);
      nx = -m / len; ny = 1 / len;
      gap = (py - height(r, px)) * ny - WHEEL;
      const lift = cos * ny - sin * nx;
      if (lift < 0.25) break;
      s = Math.min(TRAVEL, Math.max(0, s - gap / lift));
    }
    w.squeeze = s;
    w.down = s > 0 || gap < 0.01;
    const qx = px - nx * WHEEL - r.x, qy = py - ny * WHEEL - r.y;
    const vx = r.vx - r.va * qy, vy = r.vy + r.va * qx, vn = vx * nx + vy * ny, vt = vx * ny - vy * nx;
    if (!w.down) {
      w.speed += ((gas && !i ? TOP_SPEED : brake ? 0 : w.speed) - w.speed) * Math.min(1, dt * 5);
      w.turn -= (w.speed / WHEEL) * dt;
      return;
    }
    down++;
    const load = Math.max(0, STIFF * s - DAMP * vn);
    let push = -0.12 * vt;
    if (gas && !i) push += PULL * Math.max(0, 1 - vt / TOP_SPEED);
    if (brake) push += vt > 0.4 ? -STOP / 2 : i ? 0 : -BACK * Math.max(0, 1 + vt / 5);
    if (!live) push -= 2 * vt;
    const most = GRIP * load;
    if (Math.abs(push) > most) { r.slip ||= gas && !i && load > 1; push = Math.sign(push) * most; }
    const X = nx * load + ny * push, Y = ny * load - nx * push;
    fx += X; fy += Y;
    turn += qx * Y - qy * X;
    w.speed = vt + (r.slip && !i ? 5 : 0);
    w.turn -= (w.speed / WHEEL) * dt;
    // Amortizator axıra qədər sıxılıb: sərt zərbə
    if (gap < 0) hit(r, qx, qy, nx, ny, -gap, 0);
  });

  turn += (Number(gas) - Number(brake)) * TWIST * (down ? 0.18 : 1);
  r.vx += fx * dt; r.vy += fy * dt; r.va += (turn / INERTIA) * dt;
  if (!down) r.va *= 1 - 1.1 * dt;
  r.x += r.vx * dt; r.y += r.vy * dt; r.a += r.va * dt;

  for (const [u, v] of EDGES) touch(r, u, v, 0);
  if (touch(r, HEAD.spot[0], HEAD.spot[1], HEAD.r) && live) { r.end = "yixildi"; r.rest = 0; }

  if (down === 2 && live) {
    const turns = Math.round((r.a - r.level) / (2 * Math.PI));
    if (turns) { r.flips += Math.abs(turns); r.fuel = Math.min(1, r.fuel + 0.1); }
    r.level = turns * 2 * Math.PI + r.level;
  }
  if (live) {
    r.far = Math.max(r.far, r.x);
    r.fuel = Math.max(0, r.fuel - (dt / TANK) * (gas ? 1 : 0.4));
    for (const p of r.cans) if (!p.taken && near(r, p)) { p.taken = true; r.fuel = 1; }
    for (const p of r.goods) if (!p.taken && near(r, p)) { p.taken = true; r.got++; }
    // Yanacaq bitəndə skuter diyirlənib dayanır, uzun-uzadı yellənmir
    r.rest = r.fuel ? 0 : r.rest + (Math.abs(r.vx) < 0.4 ? dt : dt * 0.15);
    if (r.rest > 1) r.end = "yanacaq";
  } else r.rest += dt;
}

/** Məhsul kuryerin və ya skuterin istənilən yerinə dəyəndə yığılır */
function near(r: Ride, p: Prize) {
  const dx = p.x - r.x, dy = p.y - r.y;
  if (Math.abs(dx) > 4 || Math.abs(dy) > 4) return false;
  const u = dx * Math.cos(r.a) + dy * Math.sin(r.a), v = dy * Math.cos(r.a) - dx * Math.sin(r.a);
  return Math.hypot(u - Math.max(-1.9, Math.min(1.4, u)), v - Math.max(-0.7, Math.min(2.2, v))) < PRIZE;
}

function touch(r: Ride, u: number, v: number, radius: number) {
  const qx = u * Math.cos(r.a) - v * Math.sin(r.a), qy = u * Math.sin(r.a) + v * Math.cos(r.a);
  const m = slope(r, r.x + qx), len = Math.hypot(m, 1);
  const deep = radius - (r.y + qy - height(r, r.x + qx)) / len;
  if (deep <= 0) return false;
  hit(r, qx + (m / len) * radius, qy - radius / len, -m / len, 1 / len, deep, 0.15);
  return true;
}
/** Yerə dəyən nöqtəni saxlayır: zərbə, sürtünmə və yerin altından çıxartma */
function hit(r: Ride, qx: number, qy: number, nx: number, ny: number, deep: number, bounce: number) {
  const vx = r.vx - r.va * qy, vy = r.vy + r.va * qx, vn = vx * nx + vy * ny, vt = vx * ny - vy * nx;
  if (vn < 0) {
    const arm = qx * ny - qy * nx, side = -qx * nx - qy * ny;
    const j = (-(1 + bounce) * vn) / (1 + (arm * arm) / INERTIA);
    const f = bounce ? Math.max(-0.4 * j, Math.min(0.4 * j, -vt / (1 + (side * side) / INERTIA))) : 0;
    r.vx += nx * j + ny * f; r.vy += ny * j - nx * f; r.va += (arm * j + side * f) / INERTIA;
  }
  const out = Math.min(deep, 0.2) * 0.4;
  r.x += nx * out; r.y += ny * out;
}
