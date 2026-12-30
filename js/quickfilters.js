import { computeDomains, defaultFilterState, matchesFilters } from "./filters.js";
import { fieldByKey } from "./fields.js";

// One-tap filters under a landing page's intro. Each one sets the same sidebar filter a visitor
// could set by hand, so it shows up as an ordinary chip and can be removed or adjusted there.
//
// Nothing here is a promise about the data: pickQuickFilters() tests every candidate against
// the page's own cars and drops any that match almost none of them, or almost all. So a button
// can't go stale as cars come and go, and there is no per-page list to keep checked.
const MAX_SHOWN = 4;
const MIN_CARS = 2;
const MAX_SHARE = 0.8;   // above this it barely narrows anything

const CANDIDATES = {
  tow5000:    { key: "towCapacityLbs", min: 5000, label: "Tows 5,000 lb+" },
  cargo60:    { key: "maxCubicFeet", min: 60, label: "60+ cu ft cargo" },
  charge250:  { key: "maxDcKw", min: 250, label: "250 kW+ charging" },
  awd:        { key: "drivetrain", oneOf: "AWD", label: "All-wheel drive" },
  nacs:       { key: "chargePort", oneOf: "NACS", label: "Built-in NACS port" },
  threeRow:   { key: "isThreeRow", label: "Three rows" },
  heatedRear: { key: "heatedRearSeats", label: "Heated rear seats" },
  ventilated: { key: "ventilatedAvailable", label: "Ventilated seats" },
  handsFree:  { key: "handsFreeDriving", label: "Hands-free driving" },
  carPlay:    { key: "appleCarPlay", label: "Apple CarPlay" },
  heatPump:   { key: "heatPump", label: "Heat pump" },
};
const RANGE_STEPS = [250, 350, 400];
const PRICE_STEPS = [30, 35, 40, 45, 50, 60, 70, 80, 100, 125, 150].map(k => k * 1000);
// Fills whatever a page's own `quick` list (js/hubs.js) leaves open.
const DEFAULT_ORDER = ["price", "range", "awd", "threeRow", "heatedRear", "ventilated",
                       "tow5000", "handsFree", "heatPump", "carPlay"];

// The filter value this button stands for, clamped to the page's sliders.
function targetValue(q, domains) {
  if (q.oneOf !== undefined) return new Set([q.oneOf]);
  if (q.min === undefined && q.max === undefined) return true;
  const d = domains[q.key];
  return [q.min === undefined ? d.min : Math.max(d.min, q.min),
          q.max === undefined ? d.max : Math.min(d.max, q.max)];
}

export function isQuickFilterOn(q, filterState, domains) {
  const now = filterState[q.key], want = targetValue(q, domains);
  if (want instanceof Set) return now.size === want.size && [...want].every(v => now.has(v));
  if (Array.isArray(want)) return now[0] === want[0] && now[1] === want[1];
  return now === true;
}

export function withQuickFilter(q, filterState, domains) {
  return { ...filterState, [q.key]: targetValue(q, domains) };
}

export function pickQuickFilters(hub, cars) {
  const domains = computeDomains(cars), empty = defaultFilterState(domains);
  const count = q => cars.filter(c => matchesFilters(c, withQuickFilter(q, empty, domains), domains, "")).length;
  const useful = n => n >= MIN_CARS && n <= cars.length * MAX_SHARE;

  // The option that comes closest to keeping 40% of the page.
  const bestSplit = options => options
    .map(q => ({ q, n: count(q) }))
    .filter(x => useful(x.n))
    .sort((a, b) => Math.abs(a.n / cars.length - 0.4) - Math.abs(b.n / cars.length - 0.4))[0]?.q;
  // Chosen per page: one fixed price would suit Kia or Lucid, not both.
  const price = () => bestSplit(PRICE_STEPS.map(max =>
    ({ key: "msrp", max, label: `Up to ${fieldByKey("msrp").format(max)}` })));
  // 300 is the figure people look for, so it wins unless nearly every car here passes it.
  const range = () => {
    const [r300, ...others] = [300, ...RANGE_STEPS].map(min => ({ key: "epaRange", min, label: `${min}+ miles` }));
    return useful(count(r300)) ? r300 : bestSplit(others);
  };

  const picked = [];
  for (const id of new Set([...(hub.quick ?? []), ...DEFAULT_ORDER])) {
    if (picked.length === MAX_SHOWN) break;
    const q = id === "price" ? price() : id === "range" ? range() : CANDIDATES[id];
    if (q && useful(count(q))) picked.push(q);
  }
  return picked;
}
