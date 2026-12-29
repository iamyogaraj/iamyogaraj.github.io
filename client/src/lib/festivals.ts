/**
 * Festival calendar computed for any year, so no date table ever runs out.
 * Moon-based dates are astronomical approximations (Meeus) and can differ by a day from
 * local almanacs, which is why their greeting window is one day wider on each side.
 */
export interface Festival {
  id: string;
  greeting: string;
  icons: string;
}

const DAY = 86_400_000;
const RAD = Math.PI / 180;
const sin = (deg: number) => Math.sin(deg * RAD);

/** UTC midnight of a calendar date, used as the day key everywhere. */
const day = (y: number, m: number, d: number) => Date.UTC(y, m - 1, d);
const istDay = (ms: number) => Math.floor((ms + 5.5 * 3_600_000) / DAY) * DAY;

/** Instant of new moon (k integer) or full moon (k + 0.5). */
function moon(k: number): number {
  const T = k / 1236.85;
  const E = 1 - 0.002516 * T;
  const M = 2.5534 + 29.1053567 * k;
  const Mp = 201.5643 + 385.81693528 * k;
  const F = 160.7108 + 390.67050284 * k;
  const full = !Number.isInteger(k);
  const jd =
    2451550.09766 + 29.530588861 * k + 0.00015437 * T * T +
    (full ? -0.40614 : -0.4072) * sin(Mp) +
    (full ? 0.17302 : 0.17241) * E * sin(M) +
    0.0161 * sin(2 * Mp) + 0.0104 * sin(2 * F) +
    0.0073 * E * sin(Mp - M) - 0.0051 * E * sin(Mp + M) + 0.0021 * E * E * sin(2 * M);
  return (jd - 2440587.5) * DAY;
}

/** Sidereal (Lahiri) solar longitude in degrees. */
function sunSidereal(ms: number): number {
  const T = (ms / DAY + 2440587.5 - 2451545) / 36525;
  const M = 357.52911 + 35999.05029 * T;
  const tropical = 280.46646 + 36000.76983 * T + (1.914602 - 0.004817 * T) * sin(M) + 0.019993 * sin(2 * M);
  return (((tropical - 23.853 - 1.397 * T) % 360) + 360) % 360;
}

/** The new moon opening the lunar month that starts while the sun is in `sign` (the later one in a leap month). */
function newMoonInSign(year: number, sign: number): { k: number; at: number } {
  const first = Math.floor((year - 2000) * 12.3685) - 1;
  let found = { k: first, at: moon(first) };
  for (let k = first; k < first + 15; k++) {
    const at = moon(k);
    if (new Date(at).getUTCFullYear() === year && Math.floor(sunSidereal(at) / 30) === sign) found = { k, at };
  }
  return found;
}

function easter(y: number): number {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return day(y, Math.floor(n / 31), (n % 31) + 1);
}

function fourthThursdayOfNovember(y: number): number {
  const offset = (4 - new Date(day(y, 11, 1)).getUTCDay() + 7) % 7;
  return day(y, 11, 1 + offset + 21);
}

function pongal(y: number): number {
  for (let d = 12; d < 18; d++) {
    // Evening of day d (18:00 IST): has the sun entered Capricorn?
    if (sunSidereal(day(y, 1, d) + 12.5 * 3_600_000) >= 270) return day(y, 1, d);
  }
  return day(y, 1, 14);
}

/** Matches a date in a calendar the browser already knows (Islamic, Chinese). */
function inCalendar(calendar: string, ms: number, month: string, date: string): boolean {
  const parts = new Intl.DateTimeFormat(`en-u-ca-${calendar}`, { month: "numeric", day: "numeric", timeZone: "UTC" }).formatToParts(ms);
  const get = (type: string) => parts.find((p) => p.type === type)?.value;
  return get("month") === month && get("day") === date;
}

type Rule = Festival & { lunar?: boolean; on: (ms: number, year: number) => boolean };

const fixed = (m: number, d: number) => (ms: number, y: number) => ms === day(y, m, d);
const computed = (fn: (y: number) => number) => (ms: number, y: number) => ms === fn(y);

/** Festivals sharing a day are greeted together, in this order. */
const RULES: Rule[] = [
  { id: "new-year", greeting: "Happy New Year", icons: "🎆✨🎉", on: fixed(1, 1) },
  { id: "diwali", greeting: "Happy Diwali", icons: "🪔✨🎇", lunar: true, on: computed((y) => istDay(newMoonInSign(y, 6).at - 18 * 3_600_000)) },
  { id: "holi", greeting: "Happy Holi", icons: "🎨🌈💐", lunar: true, on: computed((y) => istDay(moon(newMoonInSign(y, 10).k + 0.5) - 18 * 3_600_000) + DAY) },
  { id: "christmas", greeting: "Merry Christmas", icons: "🎄❄️🎁", on: fixed(12, 25) },
  { id: "pongal", greeting: "Happy Pongal", icons: "🌾☀️🍯", on: computed(pongal) },
  { id: "eid-al-fitr", greeting: "Eid Mubarak", icons: "🌙⭐✨", lunar: true, on: (ms) => inCalendar("islamic-umalqura", ms, "10", "1") },
  { id: "eid-al-adha", greeting: "Eid al-Adha Mubarak", icons: "🌙⭐✨", lunar: true, on: (ms) => inCalendar("islamic-umalqura", ms, "12", "10") },
  { id: "lunar-new-year", greeting: "Happy Lunar New Year", icons: "🏮🧧✨", on: (ms) => inCalendar("chinese", ms, "1", "1") },
  { id: "easter", greeting: "Happy Easter", icons: "🐣🌷🥚", on: computed(easter) },
  { id: "dussehra", greeting: "Happy Dussehra", icons: "🏹✨🌼", lunar: true, on: computed((y) => istDay(newMoonInSign(y, 5).at + 10 * DAY)) },
  { id: "halloween", greeting: "Happy Halloween", icons: "🎃🦇🕸️", on: fixed(10, 31) },
  { id: "thanksgiving", greeting: "Happy Thanksgiving", icons: "🦃🍂🥧", on: computed(fourthThursdayOfNovember) },
  { id: "tamil-new-year", greeting: "Iniya Puthandu Vazhthukal (Happy Tamil New Year)", icons: "🌼🥭✨", on: fixed(4, 14) },
  { id: "india-republic", greeting: "Happy Republic Day, India", icons: "🇮🇳✨", on: fixed(1, 26) },
  { id: "st-patrick", greeting: "Happy St Patrick's Day", icons: "☘️🍀", on: fixed(3, 17) },
  { id: "labour-day", greeting: "Happy Labour Day", icons: "🛠️🌷", on: fixed(5, 1) },
  { id: "us-independence", greeting: "Happy Fourth of July", icons: "🇺🇸🎆", on: fixed(7, 4) },
  { id: "india-independence", greeting: "Happy Independence Day, India", icons: "🇮🇳🪁", on: fixed(8, 15) },
  { id: "german-unity", greeting: "Happy German Unity Day", icons: "🇩🇪✨", on: fixed(10, 3) },
  { id: "bonfire-night", greeting: "Happy Bonfire Night", icons: "🔥🎆", on: fixed(11, 5) },
];

/** The festival for a visitor's local calendar date: the day itself first, then its eve (and the day after for moon dates). */
export function festivalOn(date: Date): Festival | null {
  const today = day(date.getFullYear(), date.getMonth() + 1, date.getDate());
  for (const offset of [0, 1, -1]) {
    const target = today + offset * DAY;
    const year = new Date(target).getUTCFullYear();
    const hits = RULES.filter((r) => (offset >= 0 || r.lunar) && r.on(target, year));
    if (hits.length) {
      return { id: hits.map((r) => r.id).join("+"), greeting: hits.map((r) => r.greeting).join(" & "), icons: hits.map((r) => r.icons).join("") };
    }
  }
  return null;
}
