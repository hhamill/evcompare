// Checks that the site still hangs together after a data change.  npm run check-site [-- --pages]
//
// audit-data.mjs asks whether the numbers in data/evs.json look right. This asks whether the things
// built from them still work: README counts, similar-vehicle comparisons and landing-page filters.
// It also lists what a regular check should look at (see MONTHLY-CHECK.md).
//
// --pages also prints every landing page's intro, to read through for anything that now sounds wrong.
//
// Exits 1 if something is broken. The "To look at" list never fails the run.
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { FIELDS } from "../js/fields.js";
import { findSimilarCars } from "../js/similar.js";
import { buildHubs, hubCars } from "../js/hubs.js";
import { pickQuickFilters, withQuickFilter, isQuickFilterOn } from "../js/quickfilters.js";
import { computeDomains, defaultFilterState, matchesFilters, describeActiveFilters, clearFilter } from "../js/filters.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = f => readFileSync(path.join(ROOT, f), "utf8");
const cars = JSON.parse(read("data/evs.json")).models;
const retired = JSON.parse(read("scripts/retired.json"));
const problems = [];

// README quotes the totals by hand.
const models = new Set(cars.map(c => `${c.make} ${c.model}`)).size;
const makes = new Set(cars.map(c => c.make)).size;
const quoted = read("README.md").match(/\*\*(\d+) trims across (\d+) models\*\* from (\d+) automakers/);
if (!quoted || quoted.slice(1).map(Number).join() !== [cars.length, models, makes].join())
  problems.push(`README.md says ${quoted ? quoted.slice(1).join("/") : "nothing we recognise"}, data has ${cars.length}/${models}/${makes}`);

// Similar vehicles must only call out a difference when both values are a known yes or no.
const flags = FIELDS.filter(f => f.type === "boolean");
for (const a of cars) for (const { car, diff } of findSimilarCars(a, cars))
  for (const label of [...diff.gained, ...diff.lost]) {
    const f = flags.find(x => x.label === label);
    if (typeof f?.get(a) !== "boolean" || typeof f?.get(car) !== "boolean")
      problems.push(`similar vehicles: ${a.id} vs ${car.id} compares an unknown "${label}"`);
  }

// Every one-tap filter on a landing page must find cars, switch on, and switch off again.
const hubs = buildHubs(cars).all;
for (const hub of hubs) {
  const list = hubCars(hub, cars), domains = computeDomains(list), empty = defaultFilterState(domains);
  if (!list.length) problems.push(`/${hub.slug}/ has no cars`);
  for (const q of pickQuickFilters(hub, list)) {
    const state = withQuickFilter(q, empty, domains);
    const works = list.some(c => matchesFilters(c, state, domains, ""))
      && isQuickFilterOn(q, state, domains) && !isQuickFilterOn(q, empty, domains)
      && describeActiveFilters(state, domains).length === 1;
    clearFilter(state, domains, { key: q.key, value: null });
    if (!works || describeActiveFilters(state, domains).length) problems.push(`/${hub.slug}/ filter "${q.label}" is broken`);
  }
}

const day = 86400000, now = Date.now(), today = new Date().toISOString().slice(0, 10);
const list = (title, items) => console.log(`  ${title}: ${items.length ? items.join(", ") : "none"}`);
console.log(`${cars.length} trims, ${models} models, ${makes} makes, ${hubs.length} landing pages`);
console.log(`Next catalogId: ${Math.max(...cars.map(c => c.catalogId), ...retired.map(r => r.catalogId)) + 1}`);
console.log("\nTo look at");
list("On-sale date has passed", cars.filter(c => c.onSaleDate && c.onSaleDate.length > 4 && c.onSaleDate <= today.slice(0, c.onSaleDate.length)).map(c => `${c.id} (${c.onSaleDate})`));
list("On-sale date still ahead", cars.filter(c => c.onSaleDate && (c.onSaleDate.length === 4 || c.onSaleDate > today.slice(0, c.onSaleDate.length))).map(c => `${c.id} (${c.onSaleDate})`));
list("Not verified in 90 days", cars.filter(c => now - Date.parse(c.lastVerifiedDate) > 90 * day).map(c => c.id));
const newest = Math.max(...cars.map(c => c.modelYear));
list(`Older than model year ${newest}`, [...new Set(cars.filter(c => c.modelYear < newest).map(c => `${c.make} ${c.model} ${c.modelYear}`))]);
list("Range is the maker's estimate", [...new Set(cars.filter(c => c.range?.estimated).map(c => `${c.make} ${c.model}`))]);
list("No EPA link", [...new Set(cars.filter(c => !c.links.epaWindowSticker).map(c => `${c.make} ${c.model}`))]);

if (process.argv.includes("--pages"))
  for (const h of hubs) console.log(`\n/${h.slug}/ (${hubCars(h, cars).length})\n${h.intro(hubCars(h, cars), cars.length, cars)}`);

console.log(problems.length ? `\nPROBLEMS (${problems.length})\n  ${problems.join("\n  ")}` : "\nNo problems.");
process.exitCode = problems.length ? 1 : 0;
