# Open now (updated 2026-12-30)

**Start here.** This list is current; everything below it is a log of past work, kept for its sources and reasoning. For the regular
data check, follow [MONTHLY-CHECK.md](MONTHLY-CHECK.md). Update this list at the end of each check.

**Dated: look at these first**

- **Chevrolet Bolt**: production reported to end 2027-01-15. GM hasn't confirmed it. The source is unnamed
  people quoted by GM Authority (early December)
- **Other cars with an on-sale date**: BMW iX4 (2027-03), Slate (2027-07); BMW i3 and iX5, Lexus RZ and TZ, R2 Premium AWD and Volvo EX60 P6
  (all just "2027"). Clear each date once the car reaches customers
- **fueleconomy.gov**: down since mid-December 2026. When it's back, see "EPA" in MONTHLY-CHECK.md

**Waiting on the maker**

- 2027 prices: Volvo EX90, Hyundai Ioniq 5 N, Hyundai Ioniq 9. 2027 range: Ford Mustang Mach-E
- New versions due in 2027: Hyundai Ioniq 6 N, Rivian R2 Standard, Slate SUVs, Jeep Recon Overland, M60 versions of the BMW i3 and iX4
- Volkswagen ID. Buzz returns in the first half of 2027 as a 2028 model, VW told dealers in September
- Hyundai Kona Electric: a 2027 return was promised in February, but it was missing from Hyundai's November list of 2027 cars
- Rivian R2 Premium RWD: orders opened 2026-12-15 and Rivian says "available now", but gives no delivery date or EPA rating yet
- Mercedes hands-free driving, due on some models in spring 2027

**Might end**

- Chevrolet Bolt, Tesla Cybertruck, Hyundai Kona Electric, Jeep Wagoneer S, Volkswagen ID. Buzz, Ford E-Transit. Details are under
  "Watch: ending, paused or unclear"

**Data gaps moved here from old sections**

- [ ] Bolt: whether it can power a home, and frunk space (probably none). Chevrolet's page mentions neither
- [ ] Three-row cargo: Mercedes GLB behind the third row (US figure), VinFast VF9 with all rear seats folded
- [ ] Lexus RZ: cargo with the seats folded, and heat pump
- [ ] Lexus ES: ground clearance and heat pump
- [ ] Hyundai Kona Electric: 0-60 and heat pump. Sources conflict or cover other years, so don't search again without a new one

Smaller gaps are listed under each car below. To see them all: `grep -n "^ *- \[ \]" TODO.md`. Most have been searched for already.

---

# TODO: Data coverage

`data/evs.json` now covers **29 makes / 81 models / 149 trims** — up from 9 makes / 16 models / 30 trims. Every make identified in the original survey below (German luxury, other premium/EV-native, mainstream, trucks, and the 2027-ready batch) has been researched and merged in, each trim sourced from manufacturer spec pages + fueleconomy.gov + a review link, following `data/SCHEMA.md`.

**2026-08-20**: Added the missing **Ford Mustang Mach-E Premium** trim (user noticed the dataset only had Select RWD and GT AWD). Added as `Premium AWD Extended Range` ($48,845, 300mi EPA, 91kWh, 150kW DC) — the popular loaded-but-not-GT configuration. `towCapacityLbs` and `groundClearanceIn` are `null`: the only figures found for these were from older-model-year or EU-spec (kg/liter) aggregator sites, not a reliable MY2026 US-spec primary source, so left null rather than guessed per `data/SCHEMA.md` rules.

**2026-08-20**: Ran a research batch on the 13 most under-researched entries surfaced by the missing-attributes audit (5 with no price at all, plus GMC Sierra EV Elevation and a Mercedes EQS cluster that were missing several core fields each). Closed 51 of ~76 core-field gaps across those entries:
- **Mercedes EQE/EQS SUV+Sedan cluster** (5 entries): filled in missing `msrp` (EQE SUV 500 4MATIC $89,500; EQS SUV 580 4MATIC $128,200), DC/L2 charging speeds (200kW/9.6kW, consistent across the whole EQS family), and 0-60 times. Still open: tow capacity/ground clearance on the two EQS Sedan entries — genuinely couldn't confirm a reliable US-specific figure.
- **Volvo EC40** (both trims): filled in `msrp` ($64,995 each, confirmed via CARB's driveclean.ca.gov, matching each entry's already-on-file range/MPGe exactly). Along the way, resolved real uncertainty about whether EC40 is still sold in the US at all (an earlier note said "reportedly skipped for MY2025") — it's back for MY2026 as part of a 4-model EX30/EX40/EC40/EX90 lineup. **Also surfaced a naming trap worth knowing about**: EC40 and EX40 are NOT the same car under different names — Volvo renamed C40 Recharge → EC40 (coupe-styled) and XC40 Recharge → EX40 (conventional SUV) as two distinct models. Search results kept conflating them. Our two EC40 entries are correctly the coupe-styled EC40; the EX40 is a completely different, real, on-sale Volvo EV (~$55,150 starting) that isn't in this dataset at all yet — worth adding in a future batch.
- **GMC Sierra EV Elevation (Standard Range)**: the worst-researched entry in the dataset (10 missing core fields) — now fully filled in: 120kWh battery (cross-checked against the Silverado EV WT's 119kWh), 4.5s 0-60, 18in wheels, 8,500lb tow, 8.1in ground clearance, and seat features.
- **Lexus RZ** (both trims): filled in 0-60 (7.2s/4.1s), DC fast-charge (150kW), ground clearance (7.9in), and seat features. Still open: tow capacity and max folded-cargo — a general RZ cargo figure was found but didn't line up with this entry's already-sourced rear-cargo number closely enough to trust, so left null rather than risk a mismatched figure.
- **VinFast VF8 (both trims) + VF9**: filled in DC/L2 charging speeds, wheel sizes (VF8 only), and cargo figures (rear/frunk for VF8, rear/max/frunk for VF9) that had been null since the original bulk-research pass.

Remaining gaps across these 13 entries are now down to 25, concentrated in seat-comfort booleans (heated steering wheel/rear seats, ventilated seats) and a few tow-capacity/ground-clearance figures — the same category of "genuinely hard to source per-trim" data that's a known, accepted gap throughout the rest of this dataset. Itemized below so this list is checkable without re-running the audit script:

- [x] *(Closed 2026-12-30: car retired)* Mercedes-Benz EQE SUV 500 4MATIC (2025) — `seats.heatedSteeringWheel`, `seats.heatedRearSeats`
- [x] *(Closed 2026-12-30: car retired)* Mercedes-Benz EQS SUV 450+ (2025) — `towCapacityLbs`
- [x] *(Closed 2026-12-30: now the 2027; ground clearance is tracked in "Mercedes EQS batch")* Mercedes-Benz EQS Sedan 450+ (2025) — `towCapacityLbs`, `groundClearanceIn`
- [x] *(Closed 2026-12-30: now the 2027; ground clearance is tracked in "Mercedes EQS batch")* Mercedes-Benz EQS Sedan 580 4MATIC (2025) — `towCapacityLbs`, `groundClearanceIn`
- [x] *(Closed 2026-12-30: car retired)* Volvo EC40 Single Motor Extended Range RWD (2026) — `seats.ventilatedAvailable`, `seats.heatedSteeringWheel`, `seats.heatedRearSeats`
- [x] *(Closed 2026-12-30: car retired)* Volvo EC40 Twin Motor AWD (2026) — `seats.ventilatedAvailable`, `seats.heatedSteeringWheel`, `seats.heatedRearSeats`
- [x] *(Closed 2026-12-30: moved to "Open now")* Lexus RZ (2027) — `cargo.maxCubicFeet` (tow filled 2026-12-28)
- [x] *(Closed 2026-12-30: tracked in "VinFast VF8 and VF9")* VinFast VF8 Eco (2027) — `seats.heatedRearSeats` (VinFast's own sources conflict)
- [x] VinFast VF8 Plus: filled 2026-12-30 from VinFast's 2027 spec sheet
- [x] VinFast VF9 Plus: filled 2026-12-30 from VinFast's 2027 spec sheet

Not planning to chase these further without a specific reason to — each was already searched for this session and came up empty on a reliable, US-specific, real source (not a vague/conflicting claim). Only fill one in if a genuinely solid source turns up; check the box and note the source when it does.

Also still open from the Volvo EC40 research above: **Volvo EX40 is a real, distinct, on-sale model (~$55,150 starting) that isn't in this dataset at all** — worth adding as its own model in a future batch (not a fix to an existing entry).

**2026-08-20**: Introduced a **three-state convention for numeric fields** — `null` (unknown/unresearched), `"N/A"` (the concept doesn't apply to this vehicle), `"Pending"` (known to be coming, just not published yet) — prompted by the user asking whether a pickup's missing cargo cubic feet (genuinely N/A) was being represented any differently from an unresearched cupholder count (genuinely unknown). It wasn't — both were plain `null` and rendered as the same "—" everywhere. Fixed:
- `js/fields.js`: added an `fmtNum(value, formatter)` helper and routed all 14 range-type fields' `format` functions through it, so `"N/A"`/`"Pending"` display as themselves instead of falling through to number formatting (which would've produced `NaN`/garbage).
- `js/render.js`: compare-table cells get distinct `cell-na`/`cell-pending` classes (`css/styles.css`: both muted like the existing "unknown" dash, `cell-pending` additionally italicized so it reads as "temporary" rather than permanent).
- `filters.js`/domain computation and `app.js`'s `sortCars` needed **no changes** — both already gated on `typeof v === "number"`, so the new sentinel strings automatically behave like `null` there (excluded from slider domains/winner-highlighting, sink to the bottom on sort) with no extra work.
- `data/SCHEMA.md`: documented the three states and when to use each.
- **Data reclassified**: all 10 pickup-truck-body entries' `cargo.rearCubicFeet`/`maxCubicFeet` → `"N/A"` (no enclosed cargo hold exists on a truck bed); 8 adjustable-air-suspension entries' (GMC Hummer EV Pickup/SUV, Lucid Gravity both trims, Rivian R1S both packs, R1T, Silverado EV RST) `groundClearanceIn` → `"N/A"` (no single figure meaningfully exists); Porsche Cayenne Electric's (both trims) `range.epaMiles` → `"Pending"` (on sale now, EPA just hasn't certified it yet — the one clear-cut case found).
- **Bonus fix found during the audit**: 8 entries (Audi Q4 e-tron Premium 45, Honda Prologue x2, Mercedes EQS Sedan 450+, Mercedes G-Class, Mercedes-Maybach EQS SUV, Subaru Uncharted x2) had `cargo.frunkCubicFeet: null` despite their own `notes` explicitly confirming "no frunk" — that's a real `0`, not an unknown, and other entries (BMW iX, Cadillac Lyriq, Lexus RZ, Mercedes EQE Sedan, VW ID. Buzz) already correctly used `0` for the identical situation. Fixed for consistency/comparability.
- Cache versions bumped: `fields.js` v4→v5, `render.js` v12→v13, `similar.js` v4→v5 (transitively, since it re-exports through render.js's import chain), `styles.css` v13→v14, `app.js` v22→v23.
- Verified in the browser: F-150 Lightning shows "N/A" for cargo (vs. "—" for its unresearched cupholders), Rivian R1S shows "N/A" for ground clearance, Porsche Cayenne Electric shows italicized "Pending" for EPA range, and the ground-clearance filter slider's domain is unaffected (4.4–9.8 in, no NaN/string pollution).

## What's in now

- **German luxury**: BMW (i4, i5, i7, iX, iX3), Mercedes-Benz (EQB, EQE sedan/SUV, EQS sedan/SUV), Audi (Q4/Q6/SQ6/Q8 e-tron, e-tron GT), Porsche (Taycan, Macan Electric)
- **Other premium/EV-native**: MINI (Countryman Electric only — see note below), Genesis (GV60, Electrified GV70/G80), Volvo (EX30, EX60, EX90, EC40), Polestar (2, 3, 4), Lucid (Air, Gravity), Lexus (RZ, ES)
- **Mainstream**: Nissan (Ariya, Leaf), Toyota (bZ4X), Subaru (Solterra), Fiat (500e), Acura (ZDX), VinFast (VF8, VF9)
- **Trucks**: Ford F-150 Lightning, Chevrolet Silverado EV, GMC Hummer EV Pickup, GMC Sierra EV, Tesla Cybertruck
- **More trims of makes already covered**: Kia Niro EV, Hyundai Kona Electric + Ioniq 9, Cadillac Optiq + Vistiq + Escalade IQ, Jeep Wagoneer S + Recon
- **2027 models with real published specs**: BMW iX3, Lexus ES 350e/500e, Rivian R2, Chevrolet Bolt relaunch, Volvo EX60, Dodge Charger Daytona

## Known gaps / judgment calls from this pass

- **MINI Cooper SE Hardtop is NOT in the dataset** — it's not actually sold in the US (China-built, currently tariff-blocked; MINI has deferred the US launch indefinitely). Only Countryman Electric made it in.
- **Ram 1500 REV was skipped** — confirmed cancelled; Stellantis reused the name for a gas range-extender instead, not a BEV.
- **Cadillac Celestiq** was deliberately skipped as a niche/halo trim — could add if there's interest.
- **GM Super Cruise** is normalized to `selfDriving.available: false` across every Cadillac/Chevrolet/GMC entry (treated as adaptive-cruise-tier driver-assist, not self-driving) — a few early entries briefly drifted from this and were corrected for consistency.

## Still explicitly deferred (low priority / low-volume)

- Rolls-Royce Spectre, Maserati Grecale Folgore/GranTurismo Folgore, Lotus Eletre/Emeya, Land Rover Range Rover Electric, Faraday Future FF91, Karma Revero/GS-6/GSe-6 — ultra-low-volume exotics, low practical value for a shopping-comparison tool. Add on request.

## Not yet on sale (watch, don't add yet)

- **Kia EV4** — full specs exist but US launch delayed indefinitely (tariffs/demand), no confirmed on-sale date.
- **Scout Traveler / Terra** — specs still "estimated," not final; production doesn't start until end of 2027 as **2028** models.
- **Slate Truck** — added 2026-12-30.
- **Acura RSX** — confirmed electric coupe-SUV, launching H2 2026, but no published pricing yet.
- **BMW i3 (Neue Klasse sedan)** and **BMW iX4** — confirmed specs, 2027 MY, US pricing not yet finalized.
- **VW ID. Buzz Tourer 4Motion** — confirmed for MY2027 return after a 2026 hiatus, but no pricing/specs published yet.
- **Volvo ES90** — confirmed coming to the US, only European pricing exists so far, no US configurator live.
- **Mitsubishi Eclipse Sportback EV** — added 2026-12-30.
- **Polestar 5 / 6** — real models but not sold in the US (Polestar restricted from selling vehicles with Chinese-origin software/hardware; company refocused on Europe).

## 2026-08-20 audit: 14 confirmed gaps + 3 naming fixes, queued in batches of 3

Ran a full 5-way parallel audit of all 28 makes against current 2025-2027 US-market EV lineups (triggered by spotting the missing Mach-E Premium). Found 14 real, on-sale-or-confirmed-with-published-pricing models/variants that are entirely missing, plus 3 existing entries with stale trim naming. Doing research + add in small batches (3 at a time) rather than one big parallel push, to keep capacity use per session manageable and each batch independently completable/verifiable. Order is roughly "most clearly real/simple" first.

**Batch 1 — done (2026-08-20)**
- Ford **E-Transit** — added as `Cargo Van Low Roof RWD`, $55,355, 159mi (EPA MCT-cycle rating; not in fueleconomy.gov's PowerSearch since commercial vans use a different EPA test methodology than passenger vehicles, so `range.source` points to a press article citing Ford's official figure instead). Added `"Van"` as a new `bodyStyle` value (filter sidebar picks it up automatically, no code change needed). BlueCruise isn't offered on this model at all, so `selfDriving.name` is `null` rather than reusing "BlueCruise" the way Ford's passenger EVs do.
- GMC **Hummer EV SUV** — added as `3X`, $105,300, 312mi (EPA figure carried over from the MY2025 listing, same as the Pickup 3X entry, since MY2026-specific EPA data isn't published yet). Distinct enclosed cargo hold (35.9/81.7 cu ft) vs. the Pickup's bed. Flagged an open question in its `notes`: one source suggests the Hummer EV doesn't get a native NACS port as standard until MY2027, which would contradict the already-existing Pickup 3X entry's `NACS` value — kept `NACS` for consistency with that sibling entry for now, but this is worth confirming against an official GMC spec sheet and fixing both entries together if wrong.
- Hyundai **Ioniq 5 N** — added as its own **model** (`Ioniq 5 N`, not a trim of `Ioniq 5`, matching how Hyundai/reviewers treat the N line), $59,900 (post price-cut MY2026 figure), 221mi, 641hp/3.25s (both are the N Grin Boost peak figures, continuous rating is 601hp).

Verified all three in the card grid (132 vehicles now, was 129), compare table, and detail modal.

**Batch 2 — done (2026-08-20)**
- Audi **A6 e-tron** — added as 2 trims: `Premium` (RWD, $66,700, 348mi, 375hp) and `Premium Plus quattro` (AWD, $72,000, 327mi, 466hp). New sedan nameplate on the PPE platform (shared with Q6 e-tron), sold in the US as the A6 Sportback e-tron fastback body. Tow capacity/ground clearance left null — only European Avant-wagon figures were found, which don't reliably apply to the US sedan.
- Mercedes-Benz **G-Class Electric** — added as `G 580 w/EQ Technology`, $163,200, 239mi, 579hp/4.6s. Single US configuration (no lower trim), so only one entry rather than the usual pair. Not in fueleconomy.gov's PowerSearch despite being on sale — used Edmunds' own confirmed-EPA-figure article as `range.source` instead (same workaround as the E-Transit in Batch 1).
- Mercedes-Benz **CLA Electric** — added as 2 trims: `250+ w/EQ Technology` (RWD, $47,250, 374mi, 268hp) and `350 4MATIC w/EQ Technology` (AWD, $49,800, 312mi, 349hp). Mercedes' first EV on the new MB.EA platform (distinct from the EVA2-based EQB/EQE/EQS already in the dataset) — unusually long EPA range for an 85kWh pack thanks to a new silicon-oxide-blend anode.

Verified all 5 in the card grid (137 vehicles now, was 132), compare table, and detail modal.

**Batch 3 — done (2026-08-20)**
- Mercedes-Maybach **EQS SUV** — added as `680 4MATIC`, $180,000, 300mi, 658hp/4.2s. Listed under its own `make: "Mercedes-Maybach"` (distinct from `Mercedes-Benz`) since that's how it's actually marketed/priced as its own line — filter sidebar picked up the new make automatically (29 makes now). Not in fueleconomy.gov's PowerSearch; used California ARB's driveclean.ca.gov listing as `range.source` instead (same EPA-certified figures, different database).
- Porsche **Cayenne Electric** — added as 2 trims: `Base` (AWD, $109,000, 435hp/4.5s) and `Turbo` (AWD, $163,000, 1,139hp/2.4s). New full-size SUV body style for Porsche EVs, on sale since March 2026. EPA range is genuinely not yet certified (not a fueleconomy.gov-listing gap like the other two — Porsche/reviewers are still citing WLTP/prototype estimates), so `range.epaMiles` is `null` on both trims per this dataset's "don't use uncertified marketing numbers" convention; revisit once fueleconomy.gov publishes a rating.
- Subaru **Uncharted** — added as 2 trims: `Premium` (FWD, $34,995, 308mi, 221hp) and `GT` (AWD, $43,795, 273mi, 338hp/4.7s). Subaru's first FWD-based EV, third model alongside Solterra/Trailseeker, different platform than the Toyota-shared Solterra.

Verified all 5 in the card grid (142 vehicles now, was 137), compare table, and detail modal.

**Batch 4 — done (2026-08-20)**
- Lucid **Gravity Touring** — added as `Touring AWD`, $81,525, 337mi, 560hp/4.0s. Cheaper 89kWh-pack entry point below the already-listed Grand Touring (123kWh). Ground clearance left null to stay consistent with the Grand Touring entry's own reasoning (adjustable air suspension, no single figure this dataset uses).
- Toyota **bZ Woodland** — added as 2 trims: `Woodland` ($45,300, 281mi, 375hp) and `Woodland Premium` ($47,400, adds heated/ventilated seats). Listed as its own model (not a bZ4X trim) since Toyota markets/prices it as a distinct off-road-styled trim family.
- Tesla **Model S** — added as 2 trims: `AWD` ($86,630, 410mi, 670hp/3.1s) and `Plaid AWD` ($101,630, 368mi, 1,020hp/2.0s). Long-known gap (we had 3/X/Y/Cybertruck but not S). Both trims are AWD-only now — Tesla dropped the old single-motor/RWD base config. 2026 is the final model year for this generation per multiple sources. Note: pricing came in noticeably lower than the original audit's finding ($109,990/$124,990) — used the more specific, dedicated-search figures from this session's research, but worth a quick re-check given Tesla's frequent unannounced price changes.

Verified all 5 in the card grid (147 vehicles now, was 142), compare table, and detail modal.

**Batch 5 — done (2026-08-20)**
- Tesla **Model Y L** — added as `L`, $61,990, 325mi, ~444hp (computed from published combined motor kW, not a directly-cited Tesla figure)/4.4s. New long-wheelbase 3-row/6-seat body style, not in fueleconomy.gov yet — used a dedicated review article as `range.source`. Cargo figures left null since the standard 2-row Model Y's numbers don't apply to the stretched 3-row body; frunk/tow/wheel/ground-clearance were carried over from standard Model Y as shared-platform figures.
- Tesla **Model X base AWD** — added as `AWD`, $99,900, 352mi, 670hp/3.8s. Fills the gap where we only had Plaid. Base pricing varied a lot across sources this session ($89,990–$104,990); went with $99,900 as the most consistently-repeated figure. Cargo/frunk/tow/wheel/ground-clearance carried over directly from the existing Plaid entry (shared body/platform, don't vary by motor tier).

Verified both in the card grid (149 vehicles now, was 147), compare table, and detail modal.

All 5 data batches (14 new models/variants) are now complete. Only Batch 6 (naming/staleness fixes) remains.

**Batch 6 — done (2026-08-20)**
- Tesla Model Y **"Long Range AWD" → "Premium AWD"** — confirmed a pure label change (Tesla renamed the tier mid-model-year), same $48,990 price and specs. `id` updated to `tesla-model-y-2026-premium-awd`.
- Tesla Cybertruck **"Dual Motor AWD" → "AWD"** — matches Tesla's actual current 3-tier naming (AWD / Premium AWD / Cyberbeast). Also caught two real spec drifts while in there: price was stale at $59,990 (Tesla raised it to $69,990 on 2026-03-01) and tow capacity corrected from 7,500 lbs to 11,000 lbs per a more specific source. `id` updated to `tesla-cybertruck-2026-awd`.
- Toyota **bZ4X → bZ** — this turned out to be a full MY2026 facelift, not just a badge change: switched CCS1 → native NACS, DC fast-charging unified at 150kW across trims (was split 150/100 FWD/AWD), Level 2 AC bumped 6.6kW → 11kW, and the AWD trim's power jumped 214hp → 338hp. Updated both existing entries in place (`model`, `modelYear` 2025→2026, `id`s, and all the above specs) rather than adding new rows — kept the same base+top trim pattern (XLE FWD + Limited AWD) rather than adding Toyota's new middle XLE Plus trim. New `id`s: `toyota-bz-2026-xle-fwd`, `toyota-bz-2026-limited-awd`.

Verified all three fixes in the card grid, compare table, and detail modal (149 vehicles unchanged — these were edits, not additions).

**All 6 batches from the 2026-08-20 audit are now complete.**

Also worth a quick note while we're in there: Audi Q8 e-tron (ended production Feb 2025) and Dodge Charger Daytona R/T (discontinued for MY2026) are both still accurate for the model year we have them listed as — no fix needed, just flagged in case those entries get refreshed to a newer year later.

## Next step (data)

Work through the 6 batches above in order, one at a time. After each batch: research real specs per `data/SCHEMA.md`, add the entries, verify rendering (card grid count, compare table, detail modal), and check this list off. Otherwise, revisit the "not yet on sale" watch list above once any of those get confirmed pricing/specs.

---

# TODO: Product features

Requested 2026-08-19. Doing these **sequentially, not in parallel** (parallel research agents burned through the session limit last time) — one at a time, in this order:

## 1. Mobile layout redesign — DONE

Desktop had two real mobile problems: the filter sidebar stacked full-width *above* results (long scroll before seeing any car), and the compare table's sticky label column was sized by content (`table-layout: auto` lets the widest label like "Collision Avoidance Auto-Brake" override any `min-width`), squeezing car data almost off-screen.

Fixed: filter sidebar is now an off-canvas drawer on mobile (`<880px`) — a "Filters" button in the topbar (shows active count, e.g. "Filters (3)") opens it, closeable via X/backdrop-tap/Escape/re-toggle, body scroll locked while open. Compare table switches to `table-layout: fixed` with explicit column widths on mobile so both the label column and car columns actually stay their intended size. Desktop (`>880px`) markup/behavior untouched — verified side by side. Also fixed a pre-existing unrelated bug found along the way: the search box wasn't wrapping to its own row on mobile because `flex-basis: 0%` let it shrink to ~38px instead of triggering `flex-wrap`.

## 2. Similar-cars section on the detail view — DONE

Added `js/similar.js`: ranks other cars against the one you're viewing (excludes other trims of the same model — the point is cross-shopping alternatives, not sibling trims), gated first to within ~10% price (widens to 25% if that leaves fewer than 4 matches, and falls back to ranking everything if a car has no MSRP at all), then scored by body style / three-row / drivetrain / EPA range / passenger count closeness. Top 4 shown as tiles below the main spec detail in `renderDetailModal`, each with: price + price delta ("+$1,300 vs. this car"), range delta, and up to 4 boolean feature diffs framed as gained (green "+ Heat Pump") / lost (muted "− Sliding Doors"). Clicking a tile swaps the modal to that car and re-runs the similarity search from its perspective, so you can browse a chain of alternatives without closing the modal. Verified on desktop and mobile.

## 3. Real URLs per car (+ maybe JSON-LD) — DONE (client-side routing)

Asked: is this possible without pivoting to SSR (Next.js etc.)? Short answer: partially, with a real tradeoff to decide.

- **Client-side path routing** (History API, URLs like `/2026/mach-e/gt`, using the "404.html → index.html" trick GitHub Pages needs for SPA deep-links): fully achievable within the current static/no-build architecture. Gets you shareable/bookmarkable links, working back/forward, and a specific car loading directly from a URL. This is the recommended default — small, contained, no new infra.
- **What it does NOT get you**: real SEO or link-preview cards (Slack/Twitter/Discord unfurls, search engine indexing). Those need the *server* to return car-specific HTML/JSON-LD/OpenGraph tags for that exact URL. A pure client-side SPA can't do that — the bytes served are the same generic `index.html` regardless of path; JSON-LD injected by JS after the fact is invisible to anything that doesn't execute JavaScript.
- **If real crawlability/link-previews matter**: don't need a full Next.js pivot — a lightweight prerender script (reads `evs.json`, writes one static HTML file per car with baked-in JSON-LD/OpenGraph, e.g. via a GitHub Action whenever data changes) bolts on top of the existing site without changing how it's built or hosted day-to-day. This is a bigger, separate piece of work — flagged here but not started until it's confirmed as wanted.

**Decision (2026-08-19)**: start with client-side routing only. Revisit static prerendering (real per-car HTML + JSON-LD, needed for AI crawlers like GPTBot/ClaudeBot/PerplexityBot to see anything — they don't execute JS at all, unlike Googlebot which eventually does) once hosting needs are clearer.

**Built**: `js/router.js` maps `/{modelYear}/{model-slug}/{trim-slug}` (e.g. `/2026/mustang-mach-e/gt-awd`) to a car via a precomputed path index. Clicking a car / a similar-car tile pushes a new history entry; closing the modal pushes back to `/`; browser back/forward is handled via `popstate` (no page reload either way). Direct-load and shared-link support needs GitHub Pages' `404.html` trick since there's no server to do real rewrites — added `404.html` (redirects unmatched paths to `index.html?p=/real/path`) and a restoration snippet in `index.html`'s `<head>` that puts the real path back via `history.replaceState` before the app runs.

Hit and fixed one real bug along the way: that `replaceState` call shifts the document's effective base URL *before* the browser parses the CSS/JS `<link>`/`<script>` tags below it, so every relative resource request would 404 (e.g. `css/styles.css` resolving against `/2026/mustang-mach-e/` instead of `/`). Fixed with `<base href>` in `<head>`, which pins relative-URL resolution regardless of what the path becomes.

**Deployment (confirmed 2026-08-19)**: this is live at `hhamill.github.io/evcompare/` — a GitHub Pages *project* page, not root. Set all three deployment-path constants accordingly: `<base href="/evcompare/">` in `index.html`, `BASE_PATH = "/evcompare"` in `js/router.js`, `pathSegmentsToKeep = 1` in `404.html`. Verified end to end against a local server mirroring the `/evcompare/` subpath: home load, clicking into a car, the 404→index.html deep-link restore, and browser back/forward all resolve assets and routes correctly with no 404s.

No filter/search state is reflected in the URL — only the car-detail view. Kept in scope on purpose; broadening it is a separate, larger piece of work if wanted later.

---

# TODO: Post-review polish (2026-08-20)

Five cosmetic/UX fixes from testing the deployed `hhamill.github.io/evcompare/` site — all done:

1. **Spacing** — "Add to compare" button sat right on top of the "Similar Vehicles" heading in the detail view. Added `margin-bottom` to `.modal-actions`.
2. **Mobile search-box zoom** — iOS Safari auto-zooms the page when focusing an input with `font-size` under 16px. The search box and the "Filter make…" box were both at 14px on mobile; bumped to 16px there.
3. **Back navigation not returning to home** — initial diagnosis (every similar-car click doing `pushState`, building a deep stack) turned out to be a red herring; the real fix needed was elsewhere (likely the `homePath()` trailing-slash mismatch fixed alongside this). First attempt made similar-car clicks `replaceState` instead of `pushState` so back would skip straight home from any depth — **overcorrected**: this broke the breadcrumb trail (car3→car2→car1→home) that was explicitly called out as already working well. Reverted: similar-car clicks are back to `pushState`, so back walks one car at a time same as any other trail. `historyMode` on `openDetail` is now just `push` (default — genuine new navigation from the grid/compare view *or* a similar-car hop) vs. `none` (reflecting a popstate/deep-link that already happened). Closing the modal still uses `replaceState` (unrelated to this bug — just avoids leaving a dead "closed" entry behind). Verified: a 3-deep similar-car chain now takes exactly 3 back-presses to reach home, landing on car2 then car1 in between, not skipping straight there.
4. **Unreadable blue links** — the compare table's "Review"/"Specs" links in the Links row were never actually styled, so they rendered in the browser's default link blue (built for white backgrounds) against our dark theme. Styled them with `--accent-2` to match the rest of the app.
5. **No way to open full detail from the compare view** — added a "View details" button to each column header in the compare table (both the auto-compare-at-≤5-results view and the manual multi-select compare view), wired to the same detail modal as the card grid.

All verified against the real `/evcompare/` subpath locally, both desktop and mobile.

---

# TODO: Filter slider precision (2026-08-20)

Sliders were letting continuous physical measurements drift to arbitrary decimals while dragging (step was auto-computed purely from `(max-min)/100`), and count-like fields (passengers, cupholders, USB ports, subscription cost) could land on fractional values that don't mean anything. Fixed:

- `js/fields.js`: range fields now declare an explicit `step` — `0.1` for continuous specs (Level 2 AC charging, 0–60, ground clearance, all three cargo volumes) and `1` for counts (max passengers, cupholders, USB ports, self-driving subscription). Each `format` rounds to that same precision via a shared `roundTo` helper, so raw data display (cards, compare table, modal) and slider-derived display always match.
- `js/filters.js`: the slider's HTML `step` attribute now honors `field.step` when set, instead of only the old auto-computed value.
- Found a second issue while testing: the slider's `min`/`max` bounds come straight from raw data, and real data isn't always aligned to the target precision (ground clearance `4.48`, a subscription at `$49.99`) — so even with the right `step`, dragging would start from that odd fraction and every subsequent stop would drift by the same offset (`49.99, 50.99, 51.99, ...`). Fixed by floor/ceil-ing the domain bounds to the field's step grid in `computeDomains`. Also had to guard that against a classic float bug — `6.6 / 0.1` is `65.99999999999999` in JS, not `66`, which would floor an already-clean value down to the previous step — with a `1e-9` epsilon nudge before flooring/ceiling.

Verified: sliders for the affected fields only stop on clean values, and detail/compare/card display for all of them (e.g. Mustang Mach-E GT: `10.5 kW`, `5.6s`, `5.7 in`, `4.8 cf`, `$50/mo` from a raw `$49.99`) is clean with no stray decimals.

---

# TODO: Dual-range slider stuck-thumb bug (2026-08-20)

Reported: dragging a slider's low and high handles to the same value at the *top* of the range (e.g. Max Passengers to 7–7) made it impossible to drag the low handle back down — every attempt just re-grabbed the high handle instead, which is clamped to never go below the low one, so it looked frozen. Same setup at the *bottom* of the range worked fine.

Root cause: the two handles are separate overlapping `<input type=range>` elements (`.range-min` / `.range-max`), stacked absolutely on top of each other. With equal DOM stacking (no `z-index` set), the later element in the markup (`.range-max`) always wins hit-testing when both thumbs sit at the same track position — regardless of which one the values would suggest you're reaching for. That's why the bottom end (where `.range-max` being on top is what you want, to drag it up) worked, and the top end (where you'd need `.range-min` on top, to drag it down) didn't.

Fixed in `js/filters.js`'s `updateVisual()`: whichever thumb's value is in the upper half of the field's domain now gets `z-index: 3` (the other drops to `1`), recomputed on every drag. This only matters when the thumbs are close enough to visually overlap — for normal, well-separated positions it's a no-op.

Verified both directions on Max Passengers: dragged 7–7 down to 4–7 (previously stuck), and 4–4 up to 4–7 (already worked, confirmed still does).

---

# TODO: Modal scrollbar poking past rounded corner (2026-08-20)

Reported: the detail popover's scrollbar extended straight past the top-right rounded corner instead of curving with it. `.modal` had `overflow-y: auto` and `border-radius` on the same element — clipping content to a rounded corner is one thing, but the actual scrollbar track some browsers draw isn't guaranteed to respect that curvature, so it can poke out past it.

Fixed by moving the scroll to an inner element: `.modal` is now `overflow: hidden` (clips everything, including whatever the browser draws for a child's scrollbar, to the rounded corner — this part is reliable) and a flex column; `.modal-body` (the actual content) got `overflow-y: auto` + the padding that used to live on `.modal` + `min-height: 0` (the standard fix so a flex child scrolls instead of just stretching its parent). `#modalCloseBtn` stays a sibling of `.modal-body`, so it's unaffected by the inner scroll and stays fixed in the corner while content scrolls underneath it, same as before.

`js/app.js` had a `el.modal` reference (`document.querySelector("#detailModal .modal")`) used only to reset scroll position when switching between similar-car suggestions — since `#modalBody` (already referenced separately as `el.modalBody`) *is* the `.modal-body` element, that was a redundant duplicate reference pointing at the wrong element post-fix; removed it and pointed the scroll-reset at `el.modalBody` directly.

Verified on desktop and mobile: corners stay clean while scrolled, close button stays fixed in place during scroll.

---

# TODO: Theme toggle, Similar Vehicles distinction, compare-grid winners (2026-08-20)

Three requests, all done:

## 1. Manual theme toggle (was: system-preference only)

Site only ever followed `prefers-color-scheme`, no way to force a look regardless of system setting for checking both. Added a compact icon-only button in the topbar (fits inline next to Filters/Reset filters on both desktop and mobile — no wrapping issues, confirmed at 375px) that cycles **Auto → Light → Dark → Auto**, persisted in `localStorage`. Icon reflects current mode: 🌓 auto, ☀️ light, 🌙 dark.

Restructured the CSS tokens in `css/styles.css` to make this possible: base `:root` stays the dark palette (unchanged), the light-token block gained a `:not([data-theme])` guard so it only applies in "auto" mode, and two new unconditional blocks — `:root[data-theme="light"]` and `:root[data-theme="dark"]` — let an explicit choice win regardless of what the system prefers. `js/app.js` applies the stored preference (`removeAttribute`/`setAttribute("data-theme", …)` on `<html>`) as the very first thing the script does, before the data fetch even starts, so there's no flash of the wrong theme on load. Verified: cycles correctly, persists across reload, fits on mobile.

## 2. Similar Vehicles section blended into the spec detail above it

Gave `.similar-section` (the wrapping div around the "Similar Vehicles" tiles in the detail modal) a distinct treatment: bleeds to the modal's edges via negative margin (so it reads as a footer band, not just another spec section), a slightly lighter background (`--bg-card` vs the modal's `--bg-elevated`), a top border to separate it from the content above, and the heading recolored to the accent green instead of the neutral gray every other section heading uses.

## 3. Compare grid only highlighted boolean winners, not numeric ones

Added `compareBetter: "higher" | "lower"` to `js/fields.js` for fields with real consensus on which direction is better: price (lower), EPA range, max DC charging, Level 2 charging, USB ports, horsepower (all higher), 0-60 and self-driving subscription cost (lower). Deliberately left neutral — no highlighting — fields that are genuinely tradeoffs rather than a clear win: doors, wheel size, cargo volume, ground clearance, tow capacity, max passengers, cupholders, battery capacity. `renderCompareTable` in `js/render.js` computes the best value per row (only when 2+ cars have real numeric data for that field — a lone value or all-empty row doesn't get highlighted) and marks matching cell(s) with `.cell-winner`; ties are handled correctly (all tied cars get highlighted, not an arbitrary one).

Price needed a different treatment than the rest: `.compare-col-price` is *already* always rendered in accent green (matches the card grid), so marking the cheapest one "winner" the same way would have been invisible. Inverted it instead — the non-cheapest price(s) get dimmed to `--text-dim` via `.compare-col-price-not-cheapest`, so the cheapest one stands out by contrast against the others rather than by a highlight that was already the default.

Verified on a Mustang Mach-E Select vs. GT comparison: range/charging/horsepower/0-60 correctly favor the GT, Level 2 charging correctly ties (both highlighted, same value), price correctly favors the cheaper Select trim.

---

# TODO: Sticky compare-table headers (2026-08-20)

Asked: pin the column headers (car names) when scrolling down a long comparison, since past a certain point you lose track of which column is which. Also floated, more tentatively: compact the sticky header on mobile (drop price/button/icon, keep just the name) once scrolled past the top, leaving desktop's header full always.

**Root cause the header wasn't already sticky** (the CSS had `position: sticky; top: 60px` on it — looked right, didn't work): `.compare-scroll` has `overflow-x: auto` for the horizontal-scrolling-with-pinned-label-column behavior. Per the CSS overflow spec, giving an element overflow-x anything other than `visible` forces `overflow-y`'s *used* value to `auto` too, even though we never set it. That invisible auto-generated vertical scrollbox has no bounded height, so it never actually scrolls internally — and since `position: sticky` pins relative to the nearest *scrolling* ancestor, the header was quietly trying to stick to a scroll context that never scrolls, rather than the page. This is a known, easy-to-miss CSS gotcha, not something introduced by an earlier change.

**Fix**: embrace the forced behavior instead of fighting it. `.compare-scroll` now has an explicit `overflow-y: auto` and a bounded `max-height` (`calc(100vh - 190px)` desktop, `calc(100vh - 260px)` mobile — mobile's topbar wraps to two rows so there's less room above the table). The compare table now scrolls in its own contained viewport, like a spreadsheet, and `position: sticky; top: 0` on the header pins correctly to *that* — no more hardcoded, fragile "guess the topbar's pixel height" offset needed. Verified both sticky axes work together: scrolled a 4-car comparison diagonally (down *and* right) and both the header row (top) and row-label column (left) stayed correctly pinned at the same time.

**Mobile compaction**: implemented, but simplified from what was floated — rather than a scroll-triggered transition from full to compact header (which needs JS scroll-position tracking and two header representations), the mobile sticky header is just always compact: wrapped the body-style icon in its own `<span>` so CSS could target it independently, then hide `.compare-col-icon`, `.compare-col-trim`, `.compare-col-price`, and `.compare-col-view-btn` under the existing `880px` media query, leaving just the car name. Desktop is untouched — full header (icon, trim, price, View details button), always, exactly as requested. Worth revisiting with the fancier scroll-triggered version later if the always-compact tradeoff feels wrong in practice.

---

# TODO: Follow-ups on sticky compare table (2026-08-20)

Three more, after trying the sticky-header version live:

## 1. Mobile compact header dropped too much — restored trim + View details

Testing surfaced that the always-compact mobile header (name only) lost two things that turned out to matter: **trim** (often the only thing telling two rows of the same model apart — e.g. two Mach-E trims look identical as just "Ford Mustang Mach-E") and the **View details button** (no way to reach full detail once scrolled, without scrolling back to the top). Kept the compaction, narrowed its scope: mobile now hides only the icon (decorative) and price (already seen before scrolling); trim and the View details button (shrunk slightly — smaller padding/font) stay in the sticky header.

## 2. Click a row's spec label to jump straight to the winning cell

Added: clicking/tapping a row label (e.g. "Tow Capacity") scrolls that row's winning cell into view, centered — the exact "which one wins, without swiping through every column" shortcut asked for, useful on both a wide desktop comparison and a many-cars mobile swipe. Extended to boolean rows too (jumps to a "Yes" when the cars are split), not just the numeric `compareBetter` rows — same underlying "is there a real winner to point at" logic, so it felt natural to cover both. A row is only clickable when there's an actual difference between the cars (all-same or fully-empty rows have nothing to jump to, so no cursor/hover affordance on those).

Also reclassified **Tow Capacity** from neutral to `compareBetter: "higher"` in `js/fields.js` — it was used as the worked example for this feature, which only makes sense if it has a winner; the earlier "genuinely a tradeoff" reasoning didn't hold up against that.

Hit a real bug building this: `scrollIntoView({behavior: "smooth", ...})` silently did nothing when called from the row-label click handler — confirmed by testing the identical call directly at the console (worked) vs. through the actual click path (didn't), and separately confirmed `behavior: "auto"` works fine through that same click path. Root cause looks like smooth-scrolling not animating reliably through a container that's itself nested inside another sticky-positioned scroll context (the compare table's own header/label-column stickiness) — a real, reproducible browser quirk, not a logic bug. Switched to `behavior: "auto"` (instant, no animation) since a reliable instant jump beats a broken animation.

## 3. Desktop: horizontal scrollbar hard to reach on a tall table

However precisely `.compare-scroll`'s `max-height` is tuned, a scrollbar living at the bottom edge of a tall, capped-height box is an easy target to lose track of. Rather than chase the exact pixel offset, sidestepped the problem: added `‹`/`›` buttons next to the "Comparing N vehicles" heading — which is never capped or internally scrolled, so they're always reachable regardless of table height. They only appear when the table actually overflows horizontally, disable themselves at whichever end you've scrolled to (updates live as you scroll by any method — buttons, trackpad, or the native scrollbar), and scroll by a fixed 280px per click. Desktop-only (`min-width: 881px`) — mobile scrolls the table by touch directly, so there's no equivalent "can't find the scrollbar" problem to solve there.

---

# TODO: Scrollbar corner + card grid sort (2026-08-20)

## 1. White square at the bottom-right of the compare grid

The corner where a horizontal and vertical scrollbar meet is a separate pseudo-element (`::-webkit-scrollbar-corner`) from the scrollbar track/thumb — we'd styled those but never that, so it fell back to the browser's default (stark white) styling against the dark theme. Added a themed rule for it alongside the existing scrollbar styles in `css/styles.css`.

## 2. Sort control for the card grid (not compare views)

Added a "Sort by" dropdown above the card grid: Price (low→high / high→low), Range (longest/shortest first), 0–60 (fastest/slowest first), Max Passengers (most/fewest first), plus the original default order. Scoped exactly as asked — it only ever touches `js/app.js`'s card-grid render call; the auto-compare and manual-compare table column order is untouched regardless of what's selected (verified: sorted the grid by "Max Passengers: Most first," then searched down to a 2-result auto-compare view, and the columns still came out in original catalog order, not passenger-sorted).

Cars missing a given spec (e.g. no listed 0-60 time) sink to the bottom of the sort regardless of direction, rather than clustering at the top on an ascending sort via `undefined`/`NaN` comparison weirdness. "Sort by" is independent of "Reset filters" — clearing filters doesn't reset your sort choice, matching how most shopping sites treat the two as separate controls.

---

# TODO: "Compare all" button (2026-08-20)

Added a "Compare all (N)" button next to the "Similar Vehicles" heading in the detail modal. Click it and it: replaces whatever's currently in the compare selection (not additive — a clean slate, as asked) with the car you're viewing plus its similar-vehicle matches, closes the modal, and jumps straight to the compare grid.

Naturally hidden when there are none — `renderSimilarSection` in `js/render.js` already returns nothing at all (no section, no button) when `findSimilarCars` comes back empty, so no extra condition was needed. In practice that's a rare case at our current catalog size (128 cars) — the similarity search's own fallback logic widens its net until it finds matches, so it's more of a defensive guarantee than something you'll normally see.

Verified: pre-selected an unrelated car for comparison, then opened a different car's detail and hit "Compare all" — the compare grid showed exactly the 5 cars from that button (the anchor + its 4 matches), with the earlier unrelated selection correctly gone rather than appended. Works the same on mobile.

# TODO: Static prerendering + GitHub Actions deploy (2026-08-21)

Semi-productionalizing: user wants a custom domain (`evcompare.org`, leaning `.org` over `.net` for the faint "impartial reference" connotation) and per-car pages that expose real content + schema.org structured data to crawlers/AI agents, since the site is a pure client-rendered SPA today (crawlers without JS just see an empty shell).

**What shipped:**
- **`scripts/prerender.mjs`** — a dependency-free Node build script (stdlib only, no npm install, no headless browser) that reads `data/evs.json` and writes one real static HTML page per trim at the same path `js/router.js`'s client-side router already uses (`/{modelYear}/{model-slug}/{trim-slug}/`). Each page gets a real `<title>`/meta description, Open Graph + Twitter Card tags, a `<link rel="canonical">`, and a `<script type="application/ld+json">` block using schema.org's `Car` type (brand/model/bodyType/fuelType/driveWheelConfiguration/seating/doors, an `Offer` with price when known, and an `additionalProperty` list for EV-specific specs like range/battery/charging speed/tow/ground clearance). Also emits `sitemap.xml` and `robots.txt` at the root.
  - Reuses `carPath`/`BASE_PATH` directly from `js/router.js` (imported, not reimplemented) so the URL scheme can never drift between the client router and the prerender step.
  - Respects the `null`/`"N/A"`/`"Pending"` three-state convention from `data/SCHEMA.md` — sentinel values are silently omitted from the structured data and the summary line rather than ever being emitted as a fake number (e.g. Porsche Cayenne Electric's `"Pending"` EPA range doesn't show up as a JSON-LD `additionalProperty` at all).
  - The only thing to change when moving from `hhamill.github.io/evcompare` onto the `evcompare.org` custom domain is the `SITE_BASE_URL` constant at the top of the script — same migration list as the existing `<base>`/`BASE_PATH`/`pathSegmentsToKeep` trio already documented in the code.
- **Human visitors get the full interactive app, not a static page** — each prerendered file includes the exact same `<div class="app">` shell and `<script type="module" src="js/app.js">` as `index.html`. `app.js`'s `init()` already calls `carForPath(state.pathIndex, location.pathname)` on load (this was already built for the deep-linking/back-button work earlier), so it opens the right car's detail modal automatically once JS runs — no prerender-specific client code needed. A `<noscript>` block covers the rare crawler that doesn't execute JS at all.
- **Bug found + fixed while testing this**: `js/router.js`'s `carForPath` did an exact string match against `location.pathname`, but a prerendered page's directory-index URL naturally has a trailing slash (`.../gt-awd/`) while `carPath()` never produces one (`.../gt-awd`) — silent lookup miss, app fell back to showing the homepage instead of the car. Fixed by normalizing a trailing slash off the pathname before the lookup in `carForPath` itself, so it's fixed for real users manually typing a trailing-slash URL too, not just prerendered pages. Bumped `router.js` v2→v3, `app.js` v23→v24 (its own import line changed).
- **`.github/workflows/deploy.yml`** — switches Pages deployment from "deploy from a branch" to the GitHub Actions deploy method: checkout → run the prerender script (no npm install step, since there are zero dependencies) → `actions/upload-pages-artifact` on `dist/` → `actions/deploy-pages`. Triggers on push to `main` or manually. This means `dist/`'s generated output never gets committed to the repo — it's built fresh on every deploy and only exists in the published artifact.
- **`package.json`** (new, minimal) — just `{"type": "module"}` + a `prerender` script alias. Needed only so Node treats the existing `.js` files as ES modules when importing `router.js` from the prerender script (browsers already know this via `<script type="module">`; Node needs it spelled out). No dependencies, no lockfile.
- **`.gitignore`** (new) — excludes `dist/`, `.DS_Store`, `node_modules/`.

**Verified**: ran `node scripts/prerender.mjs` locally (149 pages + sitemap.xml/robots.txt generated), spot-checked the Mach-E GT page's JSON-LD is valid/well-formed JSON, confirmed a `"Pending"`-valued field (Porsche Cayenne Electric's EPA range) is correctly omitted rather than faked, and served `dist/` locally at the `/evcompare/` path to confirm end-to-end: the static `<title>`/meta tags are present in the raw HTML immediately, and the full interactive app boots and opens the correct car's detail modal automatically.

**Still open / not done yet:**
- The GitHub Actions workflow hasn't been run for real yet — needs the repo's Pages source switched from "Deploy from a branch" to "GitHub Actions" in Settings → Pages before the first push will actually deploy anything.
- No `og:image`/`twitter:image` — this project has never stored per-car photos (uses emoji body-style icons instead), so link previews will show title/description text only, no image. Not fixed; would need either real car images or a generated placeholder card per trim.
- `www.evcompare.org` isn't configured (user is deferring this) — apex-only for now, which is what everything below already assumes.

# TODO: Custom domain migration + drop BASE_PATH entirely (2026-08-21)

User bought `evcompare.org`, set it as the GitHub Pages custom domain (verified: "DNS valid for primary"), and the 4 A + 4 AAAA records at `@` were already correctly pointed at GitHub's IPs. Rather than just flipping the 4 `BASE_PATH`-related constants per the migration plan from the prerendering work above, went further and **removed the whole base-path/`<base href>` mechanism**, since the site is now committed to root deployment (no more `hhamill.github.io/evcompare/` project-page path to support) — one less class of "remember to flip 4 constants" bug going forward, and it also fully closes out the original deep-link/404.html asset-resolution issue rather than just working around it.

**What changed:**
- **`index.html`**: removed `<base href>` entirely; `css/styles.css` → `/css/styles.css`, `js/app.js` → `/js/app.js` (both now root-relative, i.e. always resolve against the domain root regardless of what `location.pathname` is or becomes via `history.replaceState`).
- **`js/app.js`**: `fetch("data/evs.json")` → `fetch("/data/evs.json")` (same root-relative reasoning — this was the one other relative resource reference in the codebase, easy to miss since it's not an HTML tag).
- **`js/router.js`**: `BASE_PATH` set to `""` permanently (root deploy is now the only supported target without further changes) — comment rewritten to explain it no longer affects asset loading, only generated route paths.
- **`404.html`**: `pathSegmentsToKeep` → `0`.
- **`scripts/prerender.mjs`**: `SITE_BASE_URL` → `https://evcompare.org`; removed the per-page `<base href>` and made its embedded css/js references root-relative too, matching `index.html`.
- Bumped versions: `router.js` v3→v4, `app.js` v24→v25 (both its own import-line change and the fetch-path change).

**Verified**: regenerated `dist/` clean, confirmed `sitemap.xml`/JSON-LD/canonical URLs all read `https://evcompare.org/...` with no `/evcompare` prefix anywhere, and served `dist/` locally at the domain root (no subpath) to check both critical paths — a prerendered deep-link page (`/2026/mustang-mach-e/gt-awd/`) opened the correct car's detail modal with zero console errors, and in-app client-side navigation (clicking "View details" from the card grid, no page reload) correctly pushed `/2024/zdx/a-spec-rwd` with no `/evcompare` prefix and no errors.

**Not done yet**: the actual DNS `www` CNAME and Pages-source switch to GitHub Actions (see the two items just above) — this batch was purely the root-path code migration.

**Update (later same day)**: user switched Pages source to GitHub Actions, pushed — the first real deploy ran successfully. Hit one snag getting there: GitHub Pages auto-commits a `CNAME` file to the repo whenever a custom domain is set/changed in Settings, so `origin/main` had diverged (3 GitHub-authored "Create/Delete/Create CNAME" commits) from the local work. Zero file overlap between the two histories (GitHub only ever touched `CNAME`; local work never did), so `git merge origin/main` resolved with no conflicts. Site is now live at `evcompare.org`.

**Update (2026-08-21)**: user resolved the `www.evcompare.org` DNS setup on their own (outside this session — no code/config changes here). Both apex and `www` are now covered; the "not done yet" `www` notes above and in the prerendering section are closed out.

# TODO: More JSON-LD — homepage catalog, breadcrumbs, similar-vehicle links (2026-08-21)

Follow-up once the site was confirmed live: asked whether there was other worthwhile structured data beyond the per-car `Car`/`Offer` blocks already shipped. Landed on three additions, all cheap because they reuse data/logic the app already has — skipped a fourth option (dedicated comparison pages with their own JSON-LD) because it's a real feature gap, not a structured-data gap: the compare view has no shareable URL at all (pure client-side `Set` + localStorage), and prerendering every possible car combination isn't remotely tractable at 149 cars.

- **Homepage**: added `WebSite` (name/url/description) and `ItemList` enumerating all 149 cars (name + canonical URL each) as two JSON-LD blocks. `scripts/prerender.mjs` no longer copies `index.html` byte-for-byte — `buildHomepage()` now reads it and does one string-replace injecting both blocks right before `</head>`, so this is the only file where the build step modifies rather than wholly generates or verbatim-copies.
- **Per-car pages**: added `BreadcrumbList` (EV Compare → Make → Model → this trim). Make/Model are name-only, no `item` URL — there's no real crawlable page at those levels (only individual trims are routable), and fabricating URLs that don't actually filter anything felt worse than an honest 2-linked/2-unlinked hierarchy. Schema.org's `ListItem.item` is optional for exactly this reason.
- **Similar vehicles, instead of comparison pages**: added `isSimilarTo` to each car's own `Car` JSON-LD — a lightweight `Car` stub (name + url) per match. Reuses `findSimilarCars()` from `js/similar.js` directly (imported into the prerender script alongside `router.js`'s `carPath`/`BASE_PATH`, same pattern) — this is the exact same algorithm already driving the "Similar Vehicles" section and "Compare all" button in the live app, so the structured data and the UI can never disagree about what counts as similar.

**Verified**: regenerated `dist/` clean — homepage has exactly 2 JSON-LD blocks (`WebSite`, `ItemList` with `numberOfItems: 149`); spot-checked the Mach-E GT page has 2 blocks (`Car` with a 4-entry `isSimilarTo` matching what the live "Similar Vehicles" section shows, and `BreadcrumbList`), both valid JSON; served `dist/` locally at the domain root again to confirm the homepage still boots with zero console errors after switching from a raw file copy to a string-injected one.

# TODO: Discord/social unfurl — homepage meta tags, OG image, crawlable links (2026-08-21)

Follow-up on "what else helps crawlers find the site" — landed on three more additions, prompted by the user specifically caring about Discord unfurl previews (which are OG-tag-based, not Twitter-Card-based — a common mix-up).

- **Homepage `<head>` was missing everything** — no `<meta name="description">`, no OG tags, no Twitter Card, no canonical, despite every per-car page already having the full set. Added all of it directly to `index.html` (static content, no per-build data needed, so no reason to route it through the prerender script's injection step the way the JSON-LD is).
- **New: `assets/og-image.png`** — a real 1200×630 branded image (dark background, ⚡ mark, "EV Compare" wordmark, tagline), since Discord (and most platforms) show a much barer text-only card with no image at all. This project has never stored real per-car photos, so it's one site-wide image, not per-trim. Built with zero new dependencies — hand-authored `scripts/og-image-template.html`, screenshotted via local Chrome's built-in `--headless --screenshot` flag (no Puppeteer/Playwright/canvas library needed). The template is kept as a reference for regenerating later if the branding changes; it's a one-time hand-triggered asset, not rebuilt on every deploy. Deliberately left specific catalog counts (trims/makes/models) off the image itself after first drafting it with them in — hardcoded numbers on a static image would just go stale as the dataset grows.
- **Wired the image in everywhere**: `og:image`/`og:image:width`/`og:image:height`/`twitter:image` on both the homepage and every per-car page, and bumped `twitter:card` from `summary` to `summary_large_image` (the card type meant for a 1200×630-ratio image) now that there's a real one. Also added `theme-color` (`#4ee08a`, the app's accent green) — Discord uses this for the embed's left accent bar.
- **Real crawlable `<a href>` links on car pages**: the `<noscript>` fallback (previously just a plain `<h1>`/`<p>` summary) now includes a real link back to the homepage and a real link to each of the page's `isSimilarTo` matches. This is the one that actually matters for crawler *discovery* as opposed to preview quality — JSON-LD `url` fields are structured data, not something every crawler necessarily follows to find new pages, while `sitemap.xml` only helps a crawler that already knows to fetch it. Plain anchor tags sitting in the raw HTML (which noscript content is, regardless of whether a given crawler executes JS) are the most universally-respected discovery mechanism there is.
- `scripts/prerender.mjs`'s static-copy list now includes `assets/` alongside `css`/`js`/`data`/`404.html`.

**Verified**: regenerated `dist/` clean, confirmed `assets/og-image.png` copied through and served correctly (1200×630), confirmed real `og:image`/`twitter:image` URLs resolve on both the homepage and the Mach-E GT page, confirmed the Mach-E GT page's noscript block now has 5 real links (home + 4 similar cars, matching the JSON-LD `isSimilarTo` list exactly), and reloaded both the homepage and a car page locally with zero console errors.

# TODO: Real pixel-art og-image + logo (2026-08-21)

Replaced the placeholder `assets/og-image.png` (plain text card) with actual 8-bit pixel art per the user's request: two EVs facing off left-to-right. Also produced a standalone `assets/logo.png` (512×512) as a larger brand-mark asset.

- **`scripts/og-image-template.html`** rewritten to draw real pixel art via `<canvas>` instead of styled DOM/CSS — a car sprite is a plain 2D array of single-character color codes (`js/router.js`-adjacent "just data, no library" style), rendered with `fillRect` per cell and `imageSmoothingEnabled = false` for crisp blocky edges. One sprite defined (`CAR_RIGHT`); the second car is generated programmatically by mirroring the grid horizontally and remapping only the body/shadow/highlight color codes to the app's `--accent-2` blue (window/wheel/light colors intentionally stay shared between both cars). Colors are pulled directly from the live app's actual CSS custom properties (`--accent` green, `--accent-2` blue, `--text-dim`, etc.), not invented.
- Iterated on the car shape once after seeing the first render — the initial pass had smooth/rounded silhouette edges (reads as a blob, not "8-bit") and near-invisible wheels (near-black on a near-black background). Fixed with sharper stepped/tiered geometry and a mid-gray tire color plus a hubcap highlight pixel, then added soft ground-shadow ellipses under each car for grounding.
- The template now has two render modes via URL hash (`#og` for the 1200×630 unfurl image, `#logo` for a centered 512×512 single-car brand mark) sharing the same sprite/color code — documented both regeneration commands (still just local headless Chrome, no new dependencies) in the file's header comment.
- **Deliberately did not touch** the real browser-tab favicon (`<link rel="icon">` in `index.html`, an inline SVG bolt) or the in-app topbar `.brand-mark` badge (30×30px) — checked the CSS and confirmed both render far too small for this level of pixel-art detail to stay legible; a full sprite would just look like a colored smear at 16-30px, whereas the existing single bold ⚡ glyph reads cleanly at that size. `logo.png` is meant for larger contexts (README badge, GitHub social preview, Discord server icon) if wanted, not wired into the app UI itself.

**Verified**: regenerated `dist/` clean, confirmed both PNGs copy through the build (`dist/assets/og-image.png` 1200×630, `dist/assets/logo.png` 512×512) with no code changes needed elsewhere, since the OG/Twitter meta tags already point at the same `assets/og-image.png` filename from the previous batch.

# TODO: Pixel-art favicon + topbar brand mark (2026-08-21)

Follow-up: replaced the plain ⚡ emoji (favicon + topbar `.brand-mark` badge) with a small pixel-art bolt matching the new og-image/logo aesthetic. Unlike the two-car sprite, a bolt is simple enough geometry to actually stay legible at 16-30px, so this one *was* worth doing at in-app scale (the car sprite wasn't, per the note above).

- Added `BOLT_ICON` to `scripts/og-image-template.html` and a new `#icon` preview mode for checking it at real badge scale (300×300 on the actual `.brand-mark` gradient) before committing to it.
- **First attempt was a fresh design and it just didn't read as a bolt** — smooth zigzag with arbitrary shading looked like a striped ribbon, not lightning. Threw it out and instead doubled the resolution of the *already-proven* small bolt shape used as the "vs" divider between the two cars in the OG image (`bolt` array in `drawBolt`) — same silhouette, just 2x2-per-cell for more room to add a 1px gold shadow stripe along the trailing edge without touching the outline. Confirmed legible at both the 300px preview and a downscaled 32px/20px check (`sips -z`) before finalizing.
- Converted the final 8×12 pixel grid into inline SVG `<rect>` markup (generated programmatically from the same grid data, then hand-merged into horizontal *and* vertical runs — 12 rects total instead of 96 — to keep the embed reasonably sized) and swapped it into three places: `index.html`'s `<link rel="icon">`, `index.html`'s `.brand-mark` span (replacing the `⚡` text node), and `scripts/prerender.mjs`'s per-car-page favicon (which has its own independent copy of the `<link rel="icon">` tag, same as when the base-path migration touched multiple files — anywhere the favicon is hardcoded needed the same swap).
- Both the favicon and brand-mark SVGs use `shape-rendering="crispEdges"` to stay blocky rather than anti-aliased/blurred at small sizes.

**Verified**: rebuilt `dist/` clean, confirmed the brand-mark SVG is present in the live DOM, and visually checked it at actual render size (zoomed the page 6x and screenshotted the real 30×30 badge) — reads cleanly as a bolt with the gold shading giving it a bit of depth, no console errors on either the homepage or a car page.

# TODO: Favicon contrast fix + two-car topbar mark (2026-08-21)

Two follow-ups from a screenshot of the bolt-in-badge work above: the favicon's pale bolt colors blended into a light browser tab background, and the topbar mark itself was asked to become a small version of the OG image's two-cars-facing-off scene rather than staying a single bolt.

- **Favicon**: was just the bare bolt shape (transparent background, `viewBox="0 0 8 12"`). Redrew it on a solid green (`--accent`) rounded-square background (`viewBox="0 0 16 16" rx="3"`, bolt centered inside) for real contrast against any tab-bar color. Same three-place update as the earlier bolt swap — `index.html`'s `<link rel="icon">` and `scripts/prerender.mjs`'s independent copy of the same tag.
- **Topbar brand mark**: replaced the bolt-only badge with a compact version of the two-car scene. First attempt tried to get there by *cropping* the existing wide 1200×630 "og" composition (translating the canvas so the meeting point landed in a small frame) — the math looked right on paper but the result showed only tiny slivers of each car, because two full-width car sprites with a gap for the bolt are inherently ~4.5:1 on their own, so a tight icon-ish crop of that layout necessarily clips almost everything. Replaced with a purpose-built small layout instead: same `CAR_RIGHT`/`CAR_LEFT`/bolt data and `drawSprite`/`drawBolt` functions, just positioned tight at a smaller scale (`px=3` vs. the OG image's `px=12`) so both full cars actually fit.
  - Needed a real *transparent* background for this one (unlike the OG image, which bakes in its own dark backdrop) so it sits naturally on the topbar in either theme — but Chrome's `--screenshot` CLI flag turned out not to preserve alpha no matter what background-color flags were passed, always flattening to opaque. Sidestepped the whole problem: this is an in-app UI element, not something that needs to be a real image file for an external platform, so it went the same route as the bolt — generated as inline SVG `<rect>` markup (same merge-adjacent-rows-and-columns compaction as the bolt, 62 rects) instead of a PNG. Genuinely transparent by construction, no alpha-export fight needed.
  - Also caught a real gap while touching this: `scripts/prerender.mjs`'s own copy of the topbar (used on every per-car page) still had the *original* `⚡` emoji — the earlier bolt-icon batch only updated its favicon, not its brand-mark span. Fixed both in the same pass this time.
  - `.brand-mark`'s CSS lost its fixed 30×30/gradient-background/border-radius styling (that was specifically for "single glyph in a colored square"; the new mark is its own wider self-contained graphic) — now just a plain flex container sized by its SVG child.
- Bumped `styles.css` v14→v15 for the `.brand-mark` CSS change.

**Verified**: rebuilt `dist/` clean, confirmed both files' favicon and brand-mark markup match, and checked both live in the actual app (not just the isolated template) — zoomed the real page 3x on the homepage to confirm the two-car mark reads clearly next to "EV Compare," and separately rendered the favicon SVG standalone at 6x to confirm the green box now gives real contrast. No console errors.

**Follow-up same day**: user flagged a real problem before shipping — the topbar bolt (`#eef1f6`, near-white) had no background of its own anymore (the `.brand-mark` badge lost its colored backdrop in the swap above), so on a light-theme white page it would have nearly disappeared. Asked to bring back the old `.brand-mark` gradient badge behind the new two-car mark.
- Restored `.brand-mark`'s `linear-gradient(145deg, var(--accent), var(--accent-2))` background + `border-radius: 9px`, now sized as padding (`4px 8px`) around the wider content instead of a fixed 30×30 square. Shrank the SVG's display size from 120×30 to 100×25 to leave room for that padding.
- Real trade-off worth knowing about: putting the cars back on their own accent-colored background means the green car's lighter roof/highlight blends a little into the gradient's green zone (same for blue car/blue zone) — less "pop" than they had sitting on plain white. Judged acceptable since the darker shadow/wheel tones still keep both cars readable as distinct car shapes, and the bolt's contrast problem (the actual blocking issue) is now fully solved. Checked both light and dark theme live — reads cleanly in both.

# TODO: Redrawn car sprite, glow bolt, retro background (2026-08-21)

User shared a reference SVG (a much more detailed 8-bit car-vs-car scene from another site) and asked to nudge the OG image and logo in that direction — the sprites were "a little lo-fi and pointy." Favicon explicitly left alone. Studied the reference's *techniques* (stepped panel tiers instead of a triangular taper, two-tone windows with a reflection pixel, a layered glow instead of a flat-color bolt, retro horizon-glow background) and built an original sprite using them, rather than reusing their actual artwork/code.

- **`CAR_RIGHT` grid grew from 24×12 to 30×15** — the old sprite tapered from cabin straight down to the nose/tail in one step, which is what read as "pointy." The new one adds an extra shoulder tier between the cabin and the full-width body for a rounder profile, a door-line panel break, and two-tone glass (`V` for the far/rear window, `W` for the near/windshield side, plus a bright `X` reflection pixel) instead of one flat window color. Built the grid programmatically (row-by-row band definitions in a Python throwaway script) rather than hand-typing 30-character strings — caught and fixed one off-by-one row-length bug this way before it ever hit a render.
- **New `drawBoltGlow()`** — same proven zigzag shape as the existing `drawBolt`, just drawn three times at decreasing size and increasing brightness (outer orange → mid yellow → white core), centered on one point. Reuses the shape entirely; the "glow" is purely a rendering technique, not a new shape to design. Used for the OG image and logo; the topbar/favicon-scale bolt stays the flat single-color version since a 3-layer glow would likely just look muddy at that size.
- **Retro horizon-glow background** on both the OG image and logo.png — a few stacked violet bars narrowing toward a vanishing point, positioned in the gap between the title and the cars (OG image) or above the car's roof (logo). Iterated once: the first pass used thin 3px lines that read as a stray floating line rather than atmosphere, and a ground grid whose vertical lines crossed right through the tagline text — fixed by widening/brightening the bars and dropping the ground grid down to a single subtle line well clear of the text.
- **Regenerated all three consumers from the same updated grid**: `assets/og-image.png`, `assets/logo.png` (both via the same local-Chrome-headless-screenshot pipeline as before, no new dependencies), and the topbar `.brand-mark` inline SVG. That last one caught a real gotcha: the SVG markup in `index.html`/`prerender.mjs` is a *baked snapshot*, hand-generated from the grid at the time — editing `CAR_RIGHT` in the template doesn't automatically update it. Had to regenerate the rect markup from the new grid/colors and re-paste into both files, same as the very first bolt swap.
- Favicon untouched, exactly as asked — still the simple flat bolt-on-green-box from the previous batch.

**Verified**: rendered each mode standalone and iterated on the rough spots (bolt size, horizon bar visibility/position) before finalizing; regenerated `dist/` clean and checked live in the actual app — zoomed 3x on both the homepage and a car detail page to confirm the new rounder cars render correctly in the topbar badge, no console errors either page.

**Follow-up same day**: user shared a real Discord unfurl screenshot with two notes.
- **"Image feels big, text-to-image ratio is off"** — 1200×630 is actually already the standard OG/Twitter size (Twitter's own docs prefer 2:1, if anything shorter than what we had), so this wasn't a compatibility problem — it was that the actual content (cars, bolt, text) only filled a small fraction of the canvas, leaving a lot of dark empty space. Fixed by shortening the canvas to 1200×600 (2:1, still squarely standard) and scaling the content up slightly (car `px` 10→11, tighter vertical margins throughout) so it fills the frame instead of floating in it. Updated `og:image:height` (1200→600 stays, 630→600) in both `index.html` and `scripts/prerender.mjs`'s independent copy of the same meta tags.
- **Redundant description text** — "Compare specs against other EVs on EV Compare" repeats "compare"/"EV(s)" back to back. Rather than renaming the brand (user floated "EVCompare" as one option but wasn't committed to it), just dropped the trailing "on EV Compare" from the description body entirely — the title suffix and `og:site_name` already carry that attribution, so the description didn't need to repeat it. Now reads e.g. "...0–60 in 4.9s. Full specs and side-by-side comparisons."

**Verified**: regenerated `og-image.png` at the new 1200×600 size, rebuilt `dist/`, confirmed a sample car page's `<meta name="description">` and `og:image:height` both reflect the fix.

# TODO: Added GoatCounter analytics (2026-08-21)

User asked what a GoatCounter integration would require and whether it involved anything sensitive going into the (public) repo. It doesn't — the embed is a single async `<script data-goatcounter="...">` tag with no API key/secret; the site code in the URL is meant to be public (any visitor's browser already sends it, same category as a GA tracking ID).

- Added the script tag to `index.html` right after the stylesheet link, and to `scripts/prerender.mjs`'s `pageFor()` template in the same spot — the usual two-copy pattern for anything in `<head>`. The homepage's prerendered output doesn't need a separate edit since `buildHomepage()` injects JSON-LD into the real `index.html` source rather than maintaining its own copy, so it picked the tag up automatically.
- GoatCounter dashboard privacy is a separate, off-by-default setting on their end (not a repo concern) — adding the script doesn't publish the stats anywhere.

**Verified**: rebuilt `dist/` clean, grepped both the homepage and a sample car page's output for the script tag to confirm both carry it.

# TODO: Tab title didn't update on client-side "navigation" (2026-08-21)

User noticed: clicking a car opens the detail modal and silently pushState's its URL, but the tab title stays "EV Compare" — only a hard load of that same URL (e.g. the prerendered page) showed the real title. `document.title` was never touched anywhere in `js/app.js`; the correct-looking title on a direct load was coming entirely from the prerendered `<title>` tag, not any client-side logic.

- `js/app.js`: added `HOME_TITLE`/`titleFor(car)`, mirroring `scripts/prerender.mjs`'s `SITE_NAME` + per-car title format exactly (`"{year} {make} {model} {trim} — Specs & Price | EV Compare"`) so the title reads identically whether the page was hard-loaded or reached via client nav. `openDetail()` sets `document.title = titleFor(car)`; `closeModal()` sets it back to `HOME_TITLE` — both cover every call site (clicking a car, "similar vehicle" jumps, browser back/forward via `popstate`, closing the modal by backdrop/Escape/back button).
- Bumped `app.js` v25→v26 in both `index.html` and `scripts/prerender.mjs`.

**Verified**: served the site locally, clicked into a car and confirmed the tab title changed to the car's title, then closed the modal and confirmed it reverted to the homepage title — checked via the actual tab title, not just visual inspection. Rebuilt `dist/` clean.

# TODO: Distinct URL/title/pageview per entry point, for GoatCounter (2026-08-21)

User's actual goal: tell "someone looked at the homepage" apart from "someone clicked Compare" vs "someone clicked Compare all from a car's Similar Vehicles section" in GoatCounter, since right now those all look identical (no URL/pageview change on any client-side view switch). Explicitly fine with this being cosmetic/non-dynamic — no static file exists for `/compare` (149 cars → not remotely tractable to prerender every combination, same reasoning as the earlier JSON-LD comparison-pages decision), so a hard load or reload of these URLs just falls through to the homepage like any other unrecognized path.

- **New paths**: `/compare` (the floating compare bar's "Compare" button) and `/compare/similar` ("Compare all" in a car's Similar Vehicles section) — distinct so the two entry points are distinguishable in GoatCounter, not just "compare" vs "not compare." Title becomes `Comparing N vehicles — EV Compare` for both.
- **`history.replaceState`, not `pushState`**, for entering/leaving compare — same reasoning as the existing `closeModal` comment ("closing shouldn't grow the stack"): this is a mode switch on the current page, not a drill-down like opening a car, so it doesn't need its own back-stack entry and popstate doesn't need to know how to reconstruct it. Kept the car-detail pushState behavior (real breadcrumb trail) untouched.
- **`trackPageview()`**: GoatCounter's `count.js` auto-fires one pageview on initial load using whatever URL/title was current at that moment, then has no idea about later client-side changes. Calling `window.goatcounter.count()` with no arguments re-reads whatever's *currently* in the URL bar/`document.title`, so as long as it's called after our own URL/title update (not before), it registers as a real, distinct pageview. Guarded against the script not being loaded yet or being ad-blocked (common for analytics scripts) — silently no-ops rather than erroring, since this is best-effort visibility the app doesn't depend on.
- **Found and fixed the same gap for car-detail views while in there**: clicking into a car from the homepage was *also* invisible to GoatCounter before this — only a hard load/direct link of a car URL got counted, because opening the modal via `openDetail()` only changed the URL/title (from the earlier same-day fix), never called `count()`. Added the same `trackPageview()` call there and to the matching close-modal-back-to-home transition, so all three real view changes (home ↔ car, home ↔ compare, compare-from-similar) are now consistently tracked.
- **Deliberately not tracked**: browser back/forward through car pages (popstate-triggered `openDetail`/`closeModal` calls use `historyMode: "none"` and skip `trackPageview()`), and the filter-sidebar's existing silent `state.view = "results"` snap-back when adjusting a filter while in compare view (fires on every single filter interaction — far too frequent to treat as a deliberate "view" transition, and pre-existing, unrelated behavior). Both are conservative simplifications, not oversights.
- Bumped `app.js` v26→v27 in both `index.html` and `scripts/prerender.mjs`.

**Verified**: stubbed `window.goatcounter.count` with a spy in the browser console and drove all four transitions (Compare button, Compare all from similar, Back to results, Clear all) plus a car-detail open/close — each produced exactly one `count()` call with the correct path and title, no duplicates, no calls on the popstate-only paths. Rebuilt `dist/` clean.

# TODO: Security pass — escape car data before it hits innerHTML (2026-08-21)

User asked for a general security review. Found one real gap: every client-side render function (`js/render.js`, `js/filters.js`) interpolated car data straight into `innerHTML` template strings with zero HTML-escaping — car titles/trims/notes as text, `car.links.*`/`car.range.source` as raw `href` attributes. `data/evs.json` itself is clean right now (verified — no `<`/`>`/non-https scheme anywhere in it), so nothing was live-exploitable, but the data is hand-researched from external sources rather than schema-validated, and `scripts/prerender.mjs` already escapes these exact same fields for the static pages via its own `esc()` — so the client-rendered path everyone actually uses was the one gap. Fixed:

- **`js/render.js`**: added `esc()` (same char-map as `prerender.mjs`'s) and a `safeHref()` guard that only allows `http:`/`https:` URLs through as real `<a href>`s (drops anything else, including `javascript:` and malformed non-absolute strings) rather than trying to sanitize a URL string in place. Applied both across every interpolation point: `carTitle()`, `car.trim`, `car.id`/`compareAllIds` (attribute contexts), `car.notes`, and all four link fields (`links.review`, `links.manufacturerSpec`, `links.epaWindowSticker`, `range.source`). `fmtVal()` now escapes its return value once at the source, covering every field's formatted display value in one place.
- **`js/filters.js`**: same `esc()` helper, applied to enum filter values (`<span>${val}</span>` and the `data-val` attribute, replacing an incomplete manual `"`-only replace) and the range-slider's formatted min/max labels.
- Left `field.label`/`groupName` unescaped — those come from the developer-controlled `FIELDS`/`GROUP_ORDER` arrays in `fields.js`, not car data, same trust boundary as the rest of the app's own source.
- Bumped `filters.js` v7→v8, `render.js` v13→v14, `app.js` v27→v28 (imports both).

**Verified**: dynamically imported the updated `render.js` in the browser console and fed `renderDetailModal`/`renderCardGrid`/`renderCompareTable` a fabricated car object with `<script>`/`<img onerror>`/attribute-breakout payloads in every field (id, make, model, trim, notes, links) plus a `javascript:` URL and a malformed non-URL string in the link fields. No script execution in any case (checked via a `window.__xss` flag the payloads tried to set), all payloads rendered as literal escaped text, the attribute-breakout attempt stayed contained inside its `href` value, and the `javascript:`/malformed links were silently dropped rather than rendered. Then re-tested with the real dataset to confirm no regressions — car titles/prices/links render and work identically to before. Rebuilt `dist/` clean.

**Also discussed, deliberately deferred**: unmatched deep links (typo'd trim slug, or any non-car/non-`/` path) 404 once at the network level, then GitHub Pages' `404.html` redirect trick lands on the homepage with no indication the specific link didn't resolve — silent, since `carForPath()` returning null just skips `openDetail()` with no fallback UI. This is expected/inherent to the static-prerendering + GH Pages approach (same thing would happen for `/compare`/`/compare/similar` reloaded directly). Not a problem today since every car's URL is derived live from `modelYear`/`model`/`trim` (nothing stored in `data/evs.json` itself), but this session already renamed a few `id`s in place (Tesla Model Y "Premium AWD", Cybertruck, Toyota bZ4X→bZ) which silently broke their old URLs. **Revisit with a small dismissible "couldn't find that vehicle" banner once models start actually getting removed from the dataset** (rather than just renamed) — that's when a dead link is most likely to actually happen to a real visitor rather than just to us mid-edit.

# TODO: Cleaned up all 149 car "notes" fields (2026-08-21)

User spotted the GMC Sierra EV Elevation entry's `notes` field on the live site and flagged that it read like Claude's own research scratch-notes rather than customer-facing copy — phrases like "not independently confirmed this session," "Batch fix (2026-08-20): ... confirmed via a second research pass," and "consistent with how this dataset treats X elsewhere" mixed in with genuinely useful facts (no frunk, Super Cruise clarification, standard-vs-optional equipment). Dumped every entry's `notes` field to check scope — confirmed the pattern was universal: all 149 entries had a note, averaging ~640 characters before cleanup, in the exact same house style (this was written as internal batch-research documentation as the dataset was built up over many sessions, not as user-facing content).

Rewrote all 149 by hand: kept genuinely useful shopper-facing facts (no-frunk explanations, drivetrain-only availability, standard-vs-optional equipment call-outs, range-varies-by-wheel-size caveats, safety-system naming clarifications like "Super Cruise ≠ full self-driving," discontinuation/model-year notes), and cut research-process narration (session/sourcing caveats, "left null rather than guess," batch-fix logs, "consistent with this dataset" asides referencing internal field names or conventions). 132 of 149 entries changed (the other 17 were already clean); average note length dropped from ~640 to ~295 characters.

- Applied via a scratch Node script doing a targeted regex replace of just each entry's `"notes": "..."` line in `data/evs.json`, rather than a full JSON parse/stringify round-trip — the first attempt at this **did** round-trip through `JSON.parse`/`JSON.stringify`, which silently normalized every whole-number-with-a-decimal value in the file (`63.0` → `63`, `7.0` → `7`) throughout the *entire* dataset, not just the notes being touched. Caught via `git diff --stat` showing way more changed lines than the 132 notes being edited, reverted with `git checkout`, and redid it as a string-level regex replace that touches only the exact `notes` value text and leaves every other byte of the file untouched (confirmed after: diff shows exactly 132 changed lines, all of them `"notes"` lines).
- **Found and fixed a real data inconsistency in passing** (not a notes-wording issue): the Audi A6 e-tron **Premium Plus quattro** entry's note claimed "single rear motor base trim," which is self-contradictory for an AWD quattro trim — almost certainly copy-pasted from the Premium (base RWD) entry's note without updating for the AWD variant. Dropped the incorrect claim rather than asserting a new one, since the underlying `drivetrain`/`performance` fields (not touched in this pass) are the source of truth and weren't independently re-verified here — worth a quick manufacturer-spec check in a future pass to confirm those fields are correct too.

**Verified**: validated the rewritten `data/evs.json` parses as valid JSON with all 149 entries intact, confirmed via `git diff` that only `notes` lines changed (132 insertions/deletions, nothing else), spot-checked several entries' final text directly from the file (Sierra EV, Cybertruck, Porsche Cayenne Electric, Ioniq 5 N, the corrected A6 e-tron entry), and rebuilt `dist/` clean. Browser-based UI verification hit a stale-cache issue specific to this session's preview tooling (a proxy layer between the sandboxed browser and localhost kept serving pre-edit content even after restarting the dev server and opening fresh tabs) — worked around it by verifying directly against the server with `curl` and a `cache: "no-store"` fetch, both confirming the server serves the corrected content; not a real app issue, just a test-harness quirk in this session.

# TODO: Renamed Self-Driving → Hands-Free Driving, re-audited the data (2026-08-21)

Follow-up to the A6 e-tron note fix above: user asked whether that entry's underlying `drivetrain`/`performance` fields (not just the note) needed correcting too — checked, they were already correct (RWD 375hp vs AWD 466hp, properly differentiated); only the note text had the stray leftover phrase, already fixed.

That led to a bigger finding. The field was labeled "Self-Driving Capability" (`driverAssist.selfDriving.available`), but literally every note in this dataset describing one of these systems says some version of "not full self-driving" — the label never matched what the field actually measures. Audited every entry's value against its own note text and found it wasn't just a naming problem: **GM's Super Cruise was marked `available: false` in all 6 of its appearances**, while Ford's BlueCruise, Hyundai/Kia's Highway Driving Assist, and Tesla's FSD were marked `true` almost everywhere *they* appear — an undocumented, inconsistent bias, not real-world variation (`data/SCHEMA.md` never actually defined the cutoff between this field and the separate `adaptiveCruiseControl` boolean).

**Renamed the concept** to "Hands-Free Driving" — chosen over "Hands-Free *Highway* Driving" per explicit direction: geographic/rollout limits (highway-only today, Mercedes Drive Pilot's CA/NV-only restriction) don't disqualify a system, only whether it's genuinely hands-free under *some* real condition does. ("The where isn't as important as the if.")

- `js/fields.js`: `selfDriving`/`selfDrivingCost` field keys → `handsFreeDriving`/`handsFreeDrivingCost`, labels → "Hands-Free Driving" / "Hands-Free Driving Subscription".
- `js/render.js`: card badge text "Self-Driving" → "Hands-Free Driving".
- `data/SCHEMA.md`: renamed the JSON key in the example, swapped the example system from Tesla's ambiguous "Full Self-Driving (Supervised)" to the clearer BlueCruise, and added the field's first-ever written definition (a system counts if it goes genuinely hands-off under any real condition, contrasted directly against `adaptiveCruiseControl` for hands-on Level 2 systems that never do).
- `data/evs.json`: renamed `driverAssist.selfDriving` → `driverAssist.handsFreeDriving` on all 149 entries, then corrected `available`/`name`/`subscriptionUsdPerMonth` on 22 entries where the note's own description contradicted the stored value — all 6 GM Super Cruise appearances (Cadillac Optiq ×2, Lyriq ×2, Escalade IQ ×2, Vistiq ×2, Chevrolet Silverado EV ×2, GMC Sierra EV ×2, GMC Hummer EV Pickup/SUV ×2), both Ford F-150 Lightning BlueCruise trims (already had a $49.99/mo price recorded despite being marked unavailable — an internal contradiction), Chevrolet Equinox EV RS (optional Active Safety Package), Chevrolet Bolt RS (confirmed-optional per its own note — **left Bolt LT `false`, its note only says "may also be optional," genuinely unconfirmed**, and corrected the note text to preserve that hedge instead of the false certainty my earlier cleanup pass had introduced), Kia Niro EV Wave (its own note already described Highway Driving Assist II, just was never reflected in the field), both Mercedes EQS Sedan trims (SAE Level 3 Drive Pilot — genuinely hands-off, unlike EQE Sedan's lesser "Full Driving Assistance Package," correctly left alone), and Rivian R2 Performance AWD (Autonomy+, explicitly described in its own note as "hands-free" — corrected the note too, which had self-contradictorily called it "adaptive-cruise-tier" right next to that description).
- **Left unchanged, matching real distinctions already in the data**: Rivian R1S/R1T's "Highway Assist" (the dataset's own research already called it hands-on, not hands-free — matches the user's own expectation that Rivian's hands-free system is R2-only), BMW's "Driving Assistant Professional," Porsche's InnoDrive, and base-tier Nissan ProPILOT/Leaf ProPILOT (all Level 2 hands-on per their own notes, correctly excluded).
- **Flagged, not touched**: Tesla's Full Self-Driving (Supervised), true on all 11 Tesla entries — Tesla's own documentation requires hands on/near the wheel at all times, unlike the genuinely hands-off GM/Ford/Mercedes systems, so under a strict reading it may not actually qualify despite the name. Didn't flip this unilaterally given how visible/consequential it'd be (Tesla is a big share of the dataset) — needs an explicit decision. Also flagged: Lucid's DreamDrive Pro is described in 2 of 4 Lucid entries' notes as "hands-free" but never confirmed as actually orderable on those specific trims (described only as "an optional upgrade" lineup-wide) — left unconfirmed rather than guessed.
- Bumped `fields.js` v5→v6, `render.js` v14→v15, `app.js` v28→v29. Caught and fixed a real bug while doing this: only bumped the `fields.js` reference in `app.js`'s own import at first, but `filters.js`/`render.js`/`similar.js` each import `fields.js` directly with their own hardcoded version query string — left at `?v=5` they'd have loaded a second, stale copy of the `FIELDS` module (ES module caching is keyed by exact URL) with the old `selfDriving` key, silently reading `undefined` against the renamed JSON. Caught via the browser network log showing two different `fields.js` versions loading on the same page; fixed by bumping all four import sites to `?v=6` together.

**Verified**: `git diff --stat` shows only `notes`/`selfDriving`→`handsFreeDriving`/`available`/`name`/`subscriptionUsdPerMonth` lines changed in `data/evs.json`, JSON re-validated after every edit. Direct `curl` against the dev server (bypassing this session's flaky preview-tool cache) confirmed all four JS files serve consistent `?v=6` fields.js references. Ran the actual field accessor logic in Node against the real dataset: `handsFreeDriving` field correctly reads `true`/"Super Cruise"/$25 for Cadillac Optiq, and a full sweep confirmed Tesla (still true, unflagged), Rivian R1S (still false, hands-on), Rivian R2 Performance (now true) and R2 Premium (still false, unconfirmed), and BMW i4 (still false, Level 2 only) all come out exactly as intended. Rebuilt `dist/` clean.

**Follow-up same day**: asked whether Tesla's Full Self-Driving (Supervised) — the one flagged-but-unchanged entry above — should actually flip to `false` under the new hands-free definition, since Tesla's FSD nags for hands-on-wheel force when its cabin camera can't confirm attentiveness. User pushed back, correctly recalling that the camera has been able to substitute for physical hand contact for a while now (confirming attentiveness via gaze/attention rather than requiring literal torque on the wheel). Checked via web search rather than continuing from memory — confirmed: Tesla's current FSD (Supervised) is hands-off-capable, gated on eyes-on-road attention via the cabin camera, the same basic category as GM Super Cruise/Ford BlueCruise (hands-off, eyes-on), not the torque-sensed hands-on-only tier (BMW Driving Assistant Professional, Porsche InnoDrive). **No data change** — Tesla correctly stays `true`. One nuance worth remembering if this field ever grows a capability tier later: Mercedes' Drive Pilot is the one genuinely *eyes-off* (SAE Level 3) system in the dataset, a real step above the hands-off-but-eyes-on tier everything else (including Tesla) sits in — doesn't change today's binary field, just a distinction to keep in mind.

**Also confirmed, no action needed**: notes that still say things like "hands-free highway driver-assist, not full self-driving" — user confirmed this phrasing is fine to keep (it's accurate, not internal-process narration like what the earlier notes cleanup pass removed).

# TODO: Research CCS1 entries for NACS/Supercharger adapter availability — DONE (2026-08-22)

Idea floated 2026-08-21, not started at the time. **Completed same batch as the entry below** (full research pass across all 23 CCS1 makes, new `charging.nacsAdapter` field, wired into the filter/compare/detail UI) — see the "NACS/Supercharger adapter research" entry further down for the full writeup.

# TODO: Clickable logo returns home (2026-08-21)

User hit a real dead end: landed on an invalid car URL (typo'd a trim slug), and once there was no way back to the homepage via site nav short of opening a car and closing its modal (which happens to `replaceState` back to `/` as a side effect, not something discoverable). The topbar logo/"EV Compare" text looked clickable but wasn't wired to anything.

- `index.html` / `scripts/prerender.mjs`: converted the `.brand` wrapper from a plain `<div>` to `<button type="button" id="brandHome" aria-label="EV Compare — go to homepage">` (both copies, same markup otherwise) — real button, not a div with a click listener bolted on, so it's keyboard-focusable and activatable via Enter/Space by default, and screen readers announce it correctly.
- `css/styles.css`: added a button reset to `.brand` (`background: none; border: none; padding: 0; margin: 0; font: inherit; color: inherit; cursor: pointer;`) so it renders pixel-identical to the old div.
- `js/app.js`: new click handler — closes any open modal, resets `state.view` to `"results"`, and reuses the existing `leaveCompareUrl()` helper to unconditionally reset the URL/title to home and fire a GoatCounter pageview. Reusing that helper (rather than writing new history logic) means this is a real universal escape hatch: it resets the URL to `/` regardless of what it currently is, including an invalid/unmatched deep link — the exact case that started this.
- Bumped `styles.css` v15→v16, `app.js` v29→v30.

**Verified**: since the local dev server doesn't replicate GitHub Pages' 404→index.html redirect trick, reproduced the reported stuck state directly — pushed an invalid car path into the URL bar via `history.pushState` (matching what the real redirect flow leaves behind) and confirmed clicking the logo resets both the path and title back to home. Also verified it works from inside an open car detail modal (closes it and returns home in one click) and confirmed the button is a real, keyboard-focusable `<button>` with a correct `aria-label`. Rebuilt `dist/` clean, spot-checked both the homepage and a prerendered car page contain the new button.

# TODO: Double scrollbar on the compare view (2026-08-21)

User spotted a second, short (~1 inch), non-resizing scrollbar outside the compare table's own internal one. Root cause: `.content` (the shared wrapper for both the results view and the compare view) had `padding-bottom: 80px` — clearance so the floating "N selected" compare-bar pill doesn't sit on top of the last row of cards in the *results* view. The compare view doesn't need that (the floating bar is hidden while comparing, and `.compare-scroll` is already its own bounded, self-scrolling region), so that extra 80px was just tacked onto the very bottom of the page, pushing total document height past the viewport by a small, fixed amount — matching the "stays the same as I resize the window" symptom exactly, since it's a constant pixel offset, not something proportional to viewport size.

Fixed by moving that padding off the shared `.content` rule and onto `#viewResults` specifically, so the compare view no longer inherits clearance it doesn't need.

**Verified**: measured `document.documentElement.scrollHeight - window.innerHeight` in the browser with 5 cars selected for comparison at 1280×800 — 24px of overflow before the fix, 5px after (a genuine, separate ~5.5px mismatch between the topbar's real rendered height (65.5px) and a hardcoded "60px" baked into a couple of unrelated CSS calcs elsewhere — below any visible/draggable scrollbar threshold, not worth chasing further). Confirmed via git stash/pop that reverting the CSS change reproduces the larger 24px overflow, so this is the real fix and not a coincidental measurement. Rebuilt `dist/` clean.

# TODO: Per-entry lastVerifiedDate + README refresh (2026-08-21)

Two of four data ideas floated in one message; these two were quick/mechanical, done now:

**`lastVerifiedDate`** — added to all 149 entries (right after `id`), set to today (`2026-08-21`) via a script, same targeted-insertion approach as the earlier notes cleanup (confirmed via `git diff --stat`: exactly 149 pure insertions, nothing else touched). Internal provenance only, not shown in the app — tracks when each specific entry's specs were last confirmed against a real source, so staleness can be checked per-trim without re-auditing the whole dataset. Documented the field and the update rule in `data/SCHEMA.md`: bump it when re-researching/correcting that entry's actual data, not for unrelated changes (wording passes, schema/UI work) that didn't touch it.

**README refresh** — was dated Aug 19, before nearly everything from this session and the one before it (custom domain, the prerendering/JSON-LD pipeline, GitHub Actions deploy, GoatCounter, client-side routing, the three-state data convention, the Hands-Free Driving rename, Similar Vehicles, the escaping fix). Rewrote it to match current reality: corrected counts (149 trims / 83 models / 29 makes, was 128/72/28), added a real "How it's built" breakdown covering `router.js`/`similar.js`/`scripts/`/the deploy workflow/analytics (previously only listed the original 4 app files + the dataset), split Quick Start into "run the app" vs. "also preview the prerendered output," and corrected the "no build step" claim (true for the app itself, no longer true site-wide now that prerendering exists).

Not yet done — the other two ideas from the same message (a content-hash/version file for change detection, and compact shareable comparison URLs) need more design discussion before implementing; see chat for the proposed approach on each.

# TODO: Removed auto-compare-under-N-results, shipped the content-hash scheme (2026-08-22)

Two more requests in the same conversation.

**Removed the "collapse to compare view when filtered results are ≤5" behavior** — user felt the card grid is friendlier on mobile even with few results, and the manual star-then-Compare flow already covers the same need. Deleted `AUTO_COMPARE_THRESHOLD`/`autoCompare` from `js/app.js` entirely; `renderResultsView()` now shows the card grid whenever `state.view !== "compare"`, full stop, regardless of result count. Also caught and fixed a stale README bullet describing the removed behavior (had just been written this same session). Verified: narrowed a search down to 2 results and confirmed the card grid stays put rather than collapsing into the compare table.

**Shipped the content-hash idea from earlier today**, per a follow-up design (`hash`/`license`/`url` wrapper, hash covers `models` only): `data/evs.json`'s top level changed from a bare array to `{ hash, license, url, generatedAt, count, models: [...] }`.
- `hash` is `sha256:` + a SHA-256 of `JSON.stringify(models)` — deliberately *not* a hash of the whole wrapper (self-referential otherwise, since the hash field is itself part of what it'd be hashing). The value committed in the source file is cosmetic/whatever it was as of the last local build; `scripts/prerender.mjs` recomputes it fresh from the current `models` content on every deploy and overwrites `dist/data/evs.json` with the authoritative one — so it can never silently go stale the way a manually-bumped value would.
- New sibling file `dist/data/current.json` — `{ current: <same hash>, count, generatedAt }`, a few dozen bytes, so a third party checking for updates doesn't have to re-download the whole dataset just to find out nothing changed.
- `license` is `null` — deliberately not guessed (MIT is a code license; not obviously right for a data file, and it's a real declaration about how a scraped-and-curated automotive dataset can be reused). **Needs your input**, not a technical decision.
- Updated the only two read-sites (`js/app.js`'s fetch, `scripts/prerender.mjs`'s own top-of-file read) to destructure `.models` instead of treating the response as the array directly. Local dev (serving the raw source tree, no build step) keeps working unchanged, since the source file carries the same wrapper shape.
- Documented the new top-level shape in `data/SCHEMA.md` and `README.md`.

**Verified**: recomputed the hash independently from `dist/data/evs.json`'s own `models` content and confirmed it matches the embedded `hash` field and `current.json`'s value exactly. Bumped an unrelated field, rebuilt, confirmed the hash changed; reverted, rebuilt, confirmed it changed back to the original value — deterministic and content-sensitive, not just a timestamp in disguise. Loaded the app against the migrated source file in the browser: 149 cars load correctly, no console errors, manual multi-select-then-Compare flow works end to end. The `data/evs.json` diff for this migration is large (~25k lines) — expected and harmless: wrapping the array in an object shifts every existing line's indentation by one level; the actual `models` content is byte-identical to before (independently diffed to confirm).

**Follow-up same day — settled the `license` field**: user wasn't sure a real license made sense ("we scrape it from public sources, we don't own it") but didn't want to leave it blank either. Landed on **CC0-1.0** (public domain dedication — matches reality, since the underlying specs aren't copyrightable regardless of what's declared) paired with a separate, explicitly non-binding `attribution` field ("EV Compare (evcompare.org) — appreciated, not required") — a courtesy note with zero legal weight, distinct from CC BY's actual attribution *requirement*. Put the note in its own JSON field (not just README prose) so it travels with the data itself, visible to anyone who ends up with a copy secondhand. Updated `scripts/prerender.mjs` to carry `attribution` through to the build output alongside `license`. Confirmed the content hash is correctly unaffected by this change (still covers `models` only) — same hash value before and after, since no car data changed.

# TODO: Shareable comparison links + car-detail Share buttons (2026-08-22)

Built the design discussed earlier: a specific N-car comparison is now a real, reconstructable link, not just a cosmetic path.

- **`catalogId`** — added to every one of 149 `models` entries: a small permanent integer (1-149, current array order), assigned once and never reassigned/reused even if a car is later removed from the dataset. Exists purely to keep share URLs short; not shown anywhere in the app. Documented the assignment/retirement rule in `data/SCHEMA.md`.
- **`js/router.js`**: `compareSharePath(catalogIds)` builds `/compare/{id}-{id}-...`; `compareIdsFromPath(pathname)` parses it back, returning `null` for anything that isn't genuinely this pattern — importantly, this correctly falls through on the existing `/compare` and `/compare/similar` analytics-only paths ("similar" fails to parse as a number) rather than misfiring on them. Path segments, not a query string, so this rides the same 404.html deep-link mechanism already proven for car pages, rather than exercising query-string preservation, which nothing in this app has ever used before.
- **`js/app.js`**: a `catalogId → car` map built alongside the existing path index at load. Both `init()` (fresh/hard load) and the `popstate` handler (browser back/forward) now check for a `/compare/<ids>` URL and reconstruct `state.compareSet`/`state.view` from it — a car since removed from the dataset just gets silently skipped, so a link with one stale id among several still loads the rest; a link where *nothing* resolves falls back to the homepage, same as any other broken deep link. A **"Share" button** in the compare view (next to Clear all) builds the URL from the current selection, updates the address bar (`replaceState`, matching the existing "mode switch, not a new nav step" treatment already used for `/compare` itself), and copies it to the clipboard with a brief "Copied!" label flash.
- **`js/render.js`**: a matching **"Share" button** in the car detail modal, next to "Add to compare" — copies that car's own real, already-crawlable `/{year}/{model}/{trim}` URL. No new encoding needed there since individual car pages are already real prerendered pages with real URLs; this is purely a UI-convenience addition, reusing the identical copy-and-flash pattern (duplicated as a small `copyToClipboard` helper in each file, consistent with this codebase's existing `esc()`-duplication precedent, rather than threading a callback through render.js's already-long options object for something this self-contained).
- Confirmed with the user up front: shared comparison links can't carry JSON-LD or be seen by crawlers (same combinatorial-explosion reasoning as `/compare` itself — no way to prerender every combination of 149+ cars) unless the site ever moves to dynamic hosting; they're real and reconstructable for actual visitors, which was the actual ask.
- Caught and fixed a real bug of my own mid-build: the initial implementation reconstructed the compare view correctly but never updated `document.title` afterward (`closeModal()`'s call along that path unconditionally resets it to the home title, and nothing set it back) — fixed in both `init()` and the `popstate` handler to set `compareTitle(n)` after a successful reconstruction.
- Bumped `router.js` v4→v5, `render.js` v15→v16, `app.js` v32→v33 (twice — once for the feature, once for the title fix), with every importer's version-query reference updated to match (learned that lesson the hard way earlier this session).

**Verified**: unit-tested `compareIdsFromPath` directly in the browser console against good input, `/compare/similar`, bare `/compare`, a trailing slash, a car-detail path, and garbage (`1-abc-3`) — every case returned exactly what it should. Exercised the reconstruction path itself via `pushState` + a manual `popstate` dispatch (the local dev server can't replicate GitHub Pages' 404-redirect trick, so this is the closest faithful simulation, and it shares the same lookup code `init()` uses): a 3-car link reconstructed correctly with the right title; a link with one bad id among three correctly showed the two that resolved; an all-bad-ids link correctly fell back to the homepage. Verified both new Share buttons render and wire up correctly via screenshot (compare view's sits next to Clear All; the modal's sits next to Add to compare) and confirmed the built share URL (`/compare/1-2-3`) matches the actual selected cars' catalogIds. Clipboard-write itself couldn't be end-to-end verified through this session's automated browser tooling specifically (`navigator.clipboard` requires real document focus, which a scripted test lacks) — not a real-session concern, since an actual button click carries genuine focus, but flagged here rather than silently claimed as fully verified. Rebuilt `dist/` clean.

# TODO: Stale scroll position on modal/compare re-open (2026-08-22)

User: open a car's detail, scroll to the bottom, close it, open a different car — the new car's modal opened already scrolled to the bottom instead of the top. Suspected the compare grid had the same issue.

**Root cause, reproduced and confirmed directly** (not just inferred from reading the code): `openDetail()` already had `el.modalBody.scrollTop = 0` — it was just in the wrong order relative to un-hiding the modal. Setting `scrollTop` on an element that's still `hidden` (no layout box yet) is a no-op; when the element becomes visible again afterward, the browser restores whatever scroll offset it had *before* being hidden, not whatever was "written" in the meantime. Confirmed this exact mechanism in isolation in the browser console (scroll to 500, hide, write 0 while still hidden, un-hide → reads back 500, not 0) before touching any code, and confirmed the fix the same way (un-hide first, *then* write 0 → correctly reads back 0).

- **`js/app.js`'s `openDetail()`**: swapped the order — `el.detailModal.hidden = false` now runs before `el.modalBody.scrollTop = 0`, not after.
- **The compare grid had the identical bug**, confirmed by the same reproduce-in-isolation technique before fixing: `.compare-scroll` is a persistent element whose *content* (the `<table>`) gets swapped on every render, but nothing ever reset the scroll container's own `scrollTop`/`scrollLeft`, so leaving compare view and re-entering it (with entirely different, likely shorter, cars) kept showing the old scroll position. Added a `resetCompareScroll()` helper, called after `renderAll()` at each of the three places that actually *enter* compare view (the "Compare" button, "Compare all" from Similar Vehicles, and the share-link `popstate` reconstruction) — deliberately not on every re-render while already in compare view, so removing a car from an in-progress comparison doesn't yank your scroll position back to the top. (The fourth `state.view = "compare"` site, in `init()`'s fresh-load reconstruction, didn't need it — the very first render has nothing stale to reset.)
- Bumped `app.js` v33→v34.

**Verified**: reproduced both bugs live (scroll a car's modal to the bottom, close, open a different car → confirmed it opened scrolled to the bottom before the fix, to the top after; scrolled the compare grid to 300px, left and re-entered compare view with different cars selected → confirmed the same before/after). Then confirmed the fix doesn't over-fire: scrolled the compare grid, removed one car from the comparison (staying in compare view), confirmed scroll position was preserved rather than reset. Rebuilt `dist/` clean.

# TODO: NACS/Supercharger adapter research — all 91 CCS1 entries (2026-08-22)

Picked up the idea logged earlier today: for every CCS1-port entry, does the manufacturer offer a NACS adapter for Tesla Supercharger access, and what does it cost. Researched all 23 affected makes via real web search (manufacturer press releases, dealer parts listings, and press coverage — same sourcing standard as the rest of this dataset), batched by manufacturer rather than per-trim, since adapter policy is a brand-wide decision, not a trim-level one.

- **New field**: `charging.nacsAdapter: { available, costUsd }` on all 87 genuinely-CCS1 entries — `costUsd` is a number for a purchased adapter, `0` if included/standard, `null` if available but the manufacturer hasn't published a price (only Subaru Solterra, as of this research). `available: false` means no approved adapter exists at all yet, not "unresearched" — true for VinFast (no official adapter found for VF8/VF9) and specifically the Audi Q4 e-tron (excluded even though other Audi e-trons have one). Documented the field and its conventions in `data/SCHEMA.md`.
- **Wired into the app**: added `nacsAdapterAvailable` (boolean filter) and `nacsAdapterCost` (range filter, "Included" shown for $0) to `js/fields.js`, same group as the existing charging specs — the filter sidebar, compare table, and detail modal all pick it up automatically since they're generated from the shared `FIELDS` array, no other code changes needed.
- **Found and fixed two real, unrelated data bugs while researching**: the **Porsche Cayenne Electric** and **Mercedes-Benz CLA** are actually NACS-native (not CCS1 as the dataset had them) — both use a NACS port for DC fast charging paired with a separate J1772 port for AC, and both ship with an *included* reverse adapter (NACS-to-CCS1) for accessing non-Tesla CCS networks. Corrected `charging.portType` to `"NACS"` for both (4 entries total) and updated their `notes` to mention the included reverse adapter — a genuinely interesting, customer-relevant detail neither entry's notes previously captured. These 4 were excluded from the new `nacsAdapter` field entirely (it's scoped to CCS1 vehicles only, by design) rather than trying to model the reverse-direction adapter question, which wasn't what was asked.
- Research highlights worth knowing: pricing clusters roughly $175-275 depending on brand (Acura/Honda $225, Audi $200 for older Q8 e-tron but $0/included for the newer Q6 e-tron/A6 e-tron/e-tron GT family, BMW/MINI ~$175, GM $275, Ford/VW $200, Genesis/Hyundai Kona and Porsche Taycan/Macan Electric all complimentary/$0, Lucid $220, Mercedes $185 (Maybach EQS SUV gets it standard/$0), Nissan $235, Polestar/Volvo/Stellantis $230 — Volvo specifically only for EX30, since EC40/EX90 get it included).
- Bumped `fields.js` v6→v7, with every importer (`app.js`, `filters.js`, `render.js`, `similar.js`) updated to match.

**Verified**: applied the 87-entry data update via a targeted regex script (same approach as prior batches — caught and fixed a missing-trailing-comma bug in the first attempt, which broke JSON validity; the retry correctly appends a comma to whatever the prior last field was before inserting the new one). Confirmed `git diff` touches only the intended `nacsAdapter`/`portType`/`notes` lines, JSON re-validated after every edit. Confirmed the exact counts line up: 87 entries got the new field, 0 CCS1 entries were missed, the 4 reclassified entries moved from CCS1→NACS cleanly (149 total unchanged, NACS count 58→62). This session's browser-preview tooling hit its now-familiar caching quirk (a fresh page load kept showing the old sidebar without the two new filters, even after a full dev-server restart) — ruled out a real bug by doing a fully cache-busted dynamic import of the actual `renderFilterSidebar` function with a timestamped query string that had never been requested before, which rendered both new fields correctly; confirmed via `curl` that the server and every source file consistently reference the new field/version throughout. Rebuilt `dist/` clean.

# TODO: Top speed + tow capacity research — 96 fields across ~65 entries (2026-08-22)

Follow-up to "any other frequently-missing attributes worth tracking down" — a fresh null-frequency audit of the whole dataset flagged `performance.topSpeedMph` and `towCapacityLbs` as the next-most-common real gaps (113 entries missing one or both), distinct from previously-tried-and-deprioritized fields like cupholders/USB ports/seat-comfort booleans. Combined the two into one research pass rather than treating them separately, since both come from the same source type (manufacturer spec sheets); heat pump was considered and deliberately *not* chased with a dedicated pass — different, lower-hit-rate source type (feature lists, owner's manuals), left opportunistic-only.

Researched via real web search, batched by manufacturer (23 makes), same sourcing bar as the NACS batch — manufacturer spec/press pages, Edmunds/KBB, and reputable enthusiast sites, cross-checked against each other rather than trusted singly.

- **No new fields** — both `topSpeedMph` and `towCapacityLbs` already existed in the schema; this batch only filled existing `null`s with real figures. Applied `0` (not `null`) wherever a manufacturer explicitly confirmed a vehicle isn't tow-rated in the US (Fiat 500e, Mustang Mach-E, Lucid Air, both Genesis/Lexus/Audi GT-family entries, Porsche Taycan sedan, several Mercedes EQ sedans/EQB) — consistent with this dataset's existing "confirmed-not-tow-rated is a real `0`, not an `N/A`" convention, distinct from the genuine unknowns left as `null`.
- **US-vs-international conflicts handled conservatively**: top speed was treated as usually market-invariant (an electronic/motor limiter, not a certification artifact) and applied even when the clearest source was a UK/EU spec page, *unless* multiple sources actively disagreed. Tow capacity was treated as genuinely market-sensitive (hitch homologation differs by country) — declined wherever a source explicitly flagged the US rating as unconfirmed or different from the international one (both Hyundai Ioniq 6 trims, both Kona trims' tow figures, Lexus RZ, Nissan Ariya/Leaf tow, one Mercedes EQS sedan trim), rather than assuming the EU number carries over.
- **Applied real figures to 96 fields across ~65 entries** — full make list: Acura, Audi, BMW, Cadillac, Chevrolet, Dodge, Fiat, Ford, Genesis, GMC, Honda, Hyundai, Jeep, Kia, Lexus, Lucid, MINI, Mercedes-Benz, Nissan, Polestar, Porsche, Rivian, Subaru, Tesla, Toyota, VinFast, Volkswagen. Data spans both fields fairly evenly — no lopsided "all top speed, no tow" outcome.
- **Resolved an existing note's uncertainty**: the Honda Prologue EX's `notes` previously hedged that the 1,500 lb tow rating "appears tied to AWD/tow-package trims; it's unclear whether base FWD EX is tow-rated at all" — research this batch confirmed all Prologue trims (EX/Touring/Elite, FWD or AWD) share the same 1,500 lb rating, so the note was rewritten to state that plainly instead of hedging.
- **48 entries remain genuinely open** (down from 113) — left `null` rather than guessed, for one of two honest reasons: nothing reliable turned up (Cadillac Escalade IQ/Lyriq top speed, Chevrolet Blazer EV/Equinox EV top speed, GMC Hummer EV SUV top speed, Lexus ES top speed, Lucid Gravity Touring top speed, Nissan Ariya top speed, Rivian R1T Adventure/R2 top speed, Subaru Solterra/Uncharted Premium top speed, several Mercedes EQE/EQS trim-specific top speeds, Toyota bZ/bZ Woodland top speed, Tesla Model S both fields, Audi A6 e-tron both fields, BMW iX3 both fields), or sources actively conflicted on the US-specific figure (Hyundai Ioniq 6 tow, Kona tow, Lexus RZ, Nissan Ariya/Leaf tow, Mercedes CLA tow, one EQS sedan trim, Polestar 4 single-motor tow — AWD-only per Polestar's own rating).

**Verified**: applied via the same targeted-regex apply-script pattern as prior batches (scoped each replacement to a single car object's byte range, keyed off the next `"id":` occurrence, so it can't leak into a neighboring entry even when field values are as generic as `null`); `git diff --stat` showed exactly 96 insertions / 96 deletions for 96 field writes, one line changed per field, confirming no incidental corruption. JSON re-validated after applying. Re-ran the null-frequency query afterward and confirmed the remaining-gap list matches exactly what was intentionally left open (see above) — nothing silently skipped that should've been filled, nothing filled that was already set (e.g. `bmw-i4-2026-edrive40` already had `topSpeedMph: 118` before this batch and was correctly left untouched; `jeep-wagoneer-s-2025-launch-edition-awd` already had both fields and needed no change at all). Rebuilt `dist/`; confirmed the new content hash was recomputed and `current.json` matches it. Spot-checked two entries against the live dev server via `curl` (Acura ZDX A-Spec topSpeedMph: 131, Mustang Mach-E GT towCapacityLbs: 0) to confirm the served data matches the source file, sidestepping this session's known browser-preview caching quirk.

# TODO: Fixed invalid BreadcrumbList JSON-LD flagged by Google Search Console (2026-08-23)

User reported a Search Console rich-results error on `https://evcompare.org/2026/bz-woodland/woodland-premium/`: `Missing field "item" (in "itemListElement")`.

**Root cause**: the 4-level `BreadcrumbList` added back on 2026-08-21 (EV Compare → Make → Model → trim) deliberately left the Make and Model entries without an `item` URL, on the reasoning (recorded in that day's TODO entry) that "Schema.org's `ListItem.item` is optional" since there's no real crawlable page at those levels. That's technically true of the bare schema.org spec, but **wrong about what Google's rich-results validator actually requires**: Google's own structured-data guidelines mandate `item` on every `ListItem` except (optionally) the last one — the earlier design missed that distinction between the spec and Google's stricter subset of it. Confirmed live via `curl` on the reported URL before touching anything: positions 2/3 ("Toyota", "bZ Woodland") were exactly the ones missing `item`, matching the reported error precisely.

- **Fix, in `scripts/prerender.mjs`'s `breadcrumbLdFor()`**: collapsed the breadcrumb from 4 levels to 2 — EV Compare → this trim's own page — since those are the only two levels that correspond to real, crawlable URLs on this site (no separate make/model listing pages exist; it's a single-page app with client-side filtering). Both entries now carry a real `item` URL, so the "optional last item" question doesn't even come up.
- This is a site-wide fix, not specific to the reported page — `breadcrumbLdFor()` runs for all 149 car detail pages, so all of them had this same defect.

**Verified**: rebuilt `dist/` and confirmed the bZ Woodland Woodland Premium page's `BreadcrumbList` now has exactly 2 items, both with `item` URLs. Wrote a one-off script to parse the `BreadcrumbList` JSON-LD out of all 149 generated pages and check every non-last item has an `item` field — 149/149 pass, 0 failures. Didn't attempt to verify against Google's actual Rich Results Test tool (would require a live deploy + re-crawl, outside this session's tooling) — the fix directly addresses the specific field Search Console named as missing, applied identically everywhere the same defect existed.

# TODO: Replaced the pixel-art brand mark with a split-circle logo (2026-08-23)

User wasn't happy with the pixel-art "EV" mark (two tiny 8-bit cars) in the topbar/favicon and asked for alternatives. Explored several directions (split bolt, Venn rings + bolt, overlapping car silhouettes, bracketed bolt, wordmark-only, plug+checkmark) as rendered mockups; user picked a Venn-rings-and-bolt concept, then — while checking how it degraded at favicon size — we landed on something better: a single circle, split green/blue down the middle, with a dark bolt through the center. Same "two things being compared, it's electric" idea as the rings, but as one solid silhouette instead of two thin overlapping strokes, so it holds up all the way down to 16px without a separate simplified variant.

- **New mark**: a 32x32 viewBox SVG — a circle clipped into left (accent green `#4ee08a`) and right (accent blue `#5aa2ff`) halves, with a small lightning-bolt polygon in the site's dark background color (`#0b0d12`) over the middle for contrast against both halves. Fully self-contained, fixed hex values — unlike a CSS-var-driven approach, the same markup works unchanged in the topbar, the favicon, and any future static export (README, social profile), since its internal contrast (dark bolt on bright green/blue) doesn't depend on the surrounding page's theme.
- **Topbar** (`index.html` and `scripts/prerender.mjs`, `.brand-mark` span): replaced the old 68x17 pixel-sprite SVG with the new mark at 28x28. Also stripped `.brand-mark`'s CSS (`css/styles.css`) — it had a leftover diagonal green→blue gradient pill background (`padding`/`border-radius`/`background: linear-gradient(...)`) dating from an earlier single-color-bolt-on-a-badge design that predated the pixel sprite; redundant now that the mark itself already carries the green/blue split, so the pill was just visual noise behind it.
- **Favicon** (`<link rel="icon">` in both files): replaced the old 16x16 pixel gift-box-pattern data-URI with the same circle-and-bolt design, no background plate — confirmed via mockup that the green/blue split alone gives enough contrast against both light and dark browser tab bars, so an extra backing plate would just be unnecessary weight.
- Bumped the versioned `styles.css?v=17→18` reference in both files, consistent with this codebase's cache-busting convention for every asset change.
- **Cleaned up `scripts/og-image-template.html`**: its `icon` and `header` canvas-rendering modes existed specifically to derive the old pixel-art favicon/topbar mark (drawing `BOLT_ICON` on a gradient badge, and a mini two-car+bolt topbar composition) — both now genuinely dead code, since neither asset is sourced from this template anymore. Deleted both modes and their now-unused `BOLT_ICON`/`BOLT_ICON_COLORS`/`drawBoltIcon` helpers, and corrected the file's top comment, which previously (and now wrongly) described this template as "the app's brand mark / favicon source." The `og`/`logo` modes are untouched — the 1200x600 OG banner and the square `logo.png` still render the original two-car race scene, which intentionally doesn't match the new mark yet; flagged as a separate follow-up rather than scope-creeping it into this change, since it's a materially bigger, separately-authored piece of art.

**Verified**: rebuilt `dist/`; confirmed via `grep` that both the homepage and a prerendered car-detail page (`bz-woodland/woodland-premium`) carry the new mark and favicon markup identically. Loaded the app in-browser and visually confirmed the mark renders correctly in both light and dark theme (toggled live via the theme button) with no leftover gradient pill and no console errors. Confirmed `scripts/prerender.mjs` still runs clean end-to-end after the `og-image-template.html` cleanup (unrelated file, but wanted to make sure nothing else referenced the removed modes).

**Same-day follow-up — fixed a real color mismatch the user spotted**: the mark's hardcoded green/blue (`#4ee08a`/`#5aa2ff`) are the *dark* theme's `--accent`/`--accent-2` values, so the mark looked fine in dark mode but visibly brighter/more neon than the actual UI in light mode, where sliders and links use the deeper `#16a35e`/`#2a6fdb`. First attempt just hardcoded the mark to the light-theme colors instead — which predictably only moved the mismatch to dark theme (verified by screenshotting both before settling on a fix, not just assuming). The header mark is inline HTML though, not a data-URI, so it can reference live CSS custom properties: switched it to `var(--accent)`/`var(--accent-2)`/`var(--accent-contrast)` — the exact same tokens driving every slider fill and link color already — giving a pixel-perfect match in both themes with no compromise. The favicon is a genuinely separate data-URI resource with no access to page CSS, so it has no choice but a single fixed pair; kept it on the muted `#16a35e`/`#2a6fdb` values, which earlier testing had already shown read fine against both light and dark browser tab bars.

**Verified**: rebuilt `dist/`, read `getComputedStyle(document.documentElement).getPropertyValue('--accent')` directly in-browser in both themes and visually confirmed the header mark's green/blue exactly matches the sidebar's slider-fill color in each — dark theme first, then light theme via a live `data-theme` override, no restart needed. No console errors either time.

**Same-day follow-up #2 — favicon bolt color**: swapped the favicon's bolt fill from the dark navy `#0b0d12` to plain white — against the favicon's own muted `#16a35e`/`#2a6fdb` circle halves (medium-saturation, not the bright neon dark-theme colors), white reads better than a near-black bolt. Doesn't affect the header mark, which already uses `var(--accent-contrast)` and picks the right contrast color per theme on its own.

# TODO: Added a homepage intro line and a per-car summary sentence (2026-08-23)

User asked for two small content additions: a one-line "what is this page" summary at the top of the homepage (open to wording, mentioned the site being US-focused was worth calling out), and some plain-English summary text on the car detail view — both live and static — following roughly `"The {{make}} {{model}} {{trim}} is a {{maxPassengers}}-seat {{bodyStyle}} with {{epaMiles}} range and MSRP {{msrp}}."`.

- **Homepage intro**: added `<p class="intro-line">View and compare electric vehicles sold in the US. Click a model or use the filters to get started.</p>` directly inside `#viewResults`, above the sort toolbar — in both `index.html` and `scripts/prerender.mjs` (the usual shared-shell duplication in this codebase). Placing it inside `#viewResults` rather than the outer layout means it only shows in the default results view, not compare view, with no extra JS needed — it's just not in the DOM subtree that gets hidden. Mentions "sold in the US" per the request, since this dataset is US-market only (trims/pricing/availability all differ by market) and that's a genuine, useful disambiguation for a first-time visitor.
- **Per-car summary sentence**: added `carSummarySentence(car)` to `js/fields.js` — builds a sentence like *"The 2026 Toyota bZ Woodland Woodland Premium is a 5-seat SUV with 281 miles of estimated range and an MSRP of $47,400."*, gracefully dropping whichever clauses are missing data (falls back to `"an electric vehicle"` if `bodyStyle` is somehow absent, drops the seat-count phrase if `maxPassengers` is null, drops range/price clauses independently). Put it in `fields.js` rather than duplicating the logic, since `fields.js` is already cross-imported by both the browser app and `scripts/prerender.mjs` (same pattern already used for `router.js`/`similar.js`) — this way the live modal and the static page's description can never quietly drift into disagreeing about the same car.
  - Deliberately returns the bare sentence with **no trailing CTA** — an early draft baked in "Full specs below.", but that's only true in the modal (where a spec table genuinely follows); the meta description and the no-JS `<noscript>` fallback don't have one below them, so hard-coding that phrase into the shared function would've made it actively wrong in two of its three call sites. Each call site appends its own fitting ending instead: the modal appends "Full specs below.", the meta description appends "Full specs and side-by-side comparisons." (replacing the old compact `summaryLine()` construction, now deleted as dead code since this was its only caller), and the `<noscript>` block uses the bare sentence as-is.
- **Live modal** (`js/render.js`): renders the sentence as a new `.modal-summary` paragraph between the price and the spec sections.
- Bumped versions for everything touched: `fields.js` v7→v8 (new export) with all four importers updated (`app.js`, `filters.js`, `render.js`, `similar.js`), `render.js` v16→v17 (new import + markup), `app.js` v34→v35 (its own import of `render.js` changed), `styles.css` v18→v19 (new `.intro-line`/`.modal-summary` rules).

**Verified**: rebuilt `dist/`; confirmed via `grep` that the bZ Woodland Woodland Premium page's meta description now reads "The 2026 Toyota bZ Woodland Woodland Premium is a 5-seat SUV with 281 miles of estimated range and an MSRP of $47,400. Full specs and side-by-side comparisons." and its `<noscript>` paragraph carries the bare sentence. Loaded the app live: confirmed the intro line renders above the sort toolbar on the homepage, and opening a car's detail modal (Acura ZDX) shows the summary sentence correctly between the price and the spec table, reading naturally. No console errors in either case.

**Same-day follow-up #3 — promoted the summary sentence out of `<noscript>` into real static content**: user noticed the sentence wasn't showing up in "the static content source" and asked whether that'd affect crawlers, then specifically whether it'd be better placed in the JSON-LD instead. Checked the live page via `curl`: the sentence genuinely was already in the raw HTML (meta description + `<noscript>`), just not anywhere in the normal visible body — the actual detail content only exists once `js/app.js`'s `init()` runs and auto-opens the matching car's modal (confirmed this auto-open logic is real, not assumed, by reading it directly). For Google specifically this isn't a real risk (Googlebot renders JS), but other crawlers that don't execute JS only ever see the meta tag and noscript block, not real page content — and JSON-LD wouldn't help either, since it's rich-result metadata Google doesn't treat as page content for relevance/ranking, not a substitute for visible text.

- Added a genuinely-visible (not noscript-wrapped) `#staticCarIntro` block to `scripts/prerender.mjs`'s per-car page template — an `<h1>` + the summary sentence, rendered directly in the page body right after the topbar. This is real, always-present static content matching the file's own stated goal ("crawlers and AI agents see actual content... without running JS") — previously nothing about a specific car's content was visible without JS at all, only the noscript fallback (present in raw source, but never rendered by an actual browser once scripting is enabled).
- `js/app.js`'s `init()` now removes `#staticCarIntro` unconditionally as its first action — once JS is running, the real modal (or the homepage fallback, if the car's since been removed from the dataset) takes over, so the static intro would otherwise sit duplicated/invisible underneath it. No-op on the homepage, where the element doesn't exist.
- Also added `description: carSummarySentence(car)` to the `Car` JSON-LD object in `jsonLdFor()` — a low-cost addition since the field is genuinely valid schema.org, useful to AI/LLM systems that parse structured data preferentially, but explicitly not a substitute for the real visible content above; it doesn't move the needle on traditional search ranking the way real body text does.
- Bumped `styles.css` v19→v20 (new `.static-car-intro` rules), `app.js` v35→v36 (new removal logic).

**Verified**: rebuilt `dist/`; confirmed via `grep` that the new `#staticCarIntro` block and the JSON-LD `description` field both render correctly in the static output, and that the `Car` JSON-LD still parses as valid JSON. The configured local dev server serves the raw source tree, not `dist/`, so it can't exercise real per-car static pages or the GitHub Pages deep-link trick — started a throwaway `python3 -m http.server` rooted at `dist/` instead, specifically to test this faithfully. Loaded a car's real static page directly by URL: confirmed the static intro block appears correctly in the initial response, JS boots and auto-opens that exact car's detail modal (matching content, richer than the static fallback), and `document.getElementById('staticCarIntro')` returns `null` afterward — genuinely removed, not just covered up. Confirmed the homepage still loads cleanly with no console errors (the removal call is a harmless no-op there). Stopped the throwaway server once done.

**Same-day follow-up #4 — full static spec table, not just a one-liner**: asked the user to look at a real page (`/2024/zdx/type-s-awd/`) as a non-JS crawler would (via `curl`), which surfaced two real gaps: (1) the summary sentence was in `<meta>`/`<noscript>` but not in the normal visible body, since the actual detail content is 100% JS-built; (2) a follow-up question — "would JSON-LD be better?" — no: JSON-LD is rich-result metadata, not a channel Google (or anything else) treats as page content for relevance/ranking, so it doesn't substitute for real visible text. Checked what a non-rendering crawler (GPTBot, ClaudeBot, CCBot, etc. — documented as raw-HTTP fetchers, not browsers) would actually see: title/meta/JSON-LD plus one sentence, none of the other ~25 spec fields in any form. User asked for the full non-interactive render rather than a trimmed-down subset.

- **Moved `fmtVal`/`fieldByKey` from `js/render.js` into `js/fields.js`** (as exports, with fields.js gaining its own small local `esc()` to support them — a 4th copy of that same 4-line helper, consistent with the precedent already set by render.js/filters.js/prerender.mjs each carrying their own). This was necessary, not just tidier: `scripts/prerender.mjs` runs in Node and can't import `render.js` (it manipulates a real DOM), but it *can* import `fields.js` (pure data/formatting, no DOM) — same cross-import pattern already used for `router.js`/`similar.js`. Without this move, the static spec table and the live modal would have no way to guarantee they format the same value identically.
- **Renamed `#staticCarIntro` → `#staticCarDetail`** (`js/app.js`'s removal call updated to match) and expanded it in `scripts/prerender.mjs` into a complete, real rendering of the car: title, trim, price, summary sentence, the full spec table (all 7 groups, same `FIELDS`/`GROUP_ORDER` grouping as the modal, via two new small helpers `staticSpecSections()`/`staticLinksBlock()`), the manufacturer/review/EPA-sticker/fueleconomy links, notes, a back-to-home link, and a plain (non-interactive — no diff badges, no "compare all" button, since those are meaningless without JS) list of links to similar vehicles. Reuses the modal's own CSS classes (`.modal-title`/`.modal-trim`/`.modal-price`/`.modal-summary`/`.modal-section`/`.modal-grid`/`.modal-row`/`.modal-links`) directly rather than inventing parallel ones, since the content is structurally identical to the modal, just non-interactive and outside a modal backdrop.
- **Deleted the `<noscript>` block entirely** — everything it held (title, summary, back-link, similar-vehicle links) is now genuinely visible static content instead of conditionally-hidden-behind-noscript content, which no longer needs the noscript wrapper and was starting to duplicate the new `#staticCarDetail` block verbatim.
- Added a small `safeHref()` to `prerender.mjs` (mirroring `render.js`'s own) so the static links get the same http(s)-only validation as the live modal's links.
- Bumped everything this actually touched: `fields.js` v8→v9 (new exports), its four importers (`app.js`, `filters.js`, `render.js`, `similar.js`) updated to match; `render.js` v17→v18 (removed local `fmtVal`/`fieldByKey`, now imports them) and its own `similar.js` reference bumped v5→v6 purely because `similar.js`'s content changed too (its `fields.js` import line); `app.js` v36→v37 (its own `fields.js`/`filters.js`/`render.js` references all changed, plus the rename); `styles.css` v20→v21 (new `.static-car-detail`/`.static-similar-list` rules, replacing `.static-car-intro`).

**Verified**: rebuilt `dist/`; confirmed the full spec table, links, notes, and similar-vehicles list all render correctly and completely in the raw static HTML for a real page, and that both JSON-LD blocks still parse as valid JSON. Confirmed `grep -c noscript` returns 0 — no remnants. Started the same throwaway `dist/`-rooted `python3 -m http.server` used for the previous follow-up (the configured dev server can't serve real per-car static paths) and drove the actual page: the full static spec table renders on initial load, JS boots and auto-opens the matching detail modal with identical values (confirming the `fmtVal`/`fieldByKey` move didn't change any live-rendered output), `#staticCarDetail` is `null` afterward, and the homepage plus a manual compare-view test both ran clean with zero console errors in every case. Stopped the throwaway server once done.

# TODO: Added real `<lastmod>` to sitemap.xml entries (2026-08-23)

Follow-up to a sitemap question — confirmed `sitemap.xml` is fully dynamic (regenerated from the live `cars` array on every build, not hand-maintained), but it only ever emitted `<loc>`. User asked to add `<lastmod>`, since it's a real crawl-priority signal Google uses and every car already tracks a `lastVerifiedDate`.

- **Deliberately did *not* stamp every URL with the build's own timestamp.** `scripts/prerender.mjs` regenerates all 150 pages on every deploy regardless of whether anything meaningfully changed, so a naive `new Date()` for every entry would mark the whole site "modified today" on every push — exactly the kind of always-changing, ungenuine signal Google's own guidance warns erodes a crawler's trust in `lastmod` over time.
- Each car page's `<lastmod>` is its own `lastVerifiedDate` instead — already tracked for exactly this kind of provenance (per `data/SCHEMA.md`: bumped only when that entry's actual specs are re-researched/corrected, not for unrelated template/wording passes). Genuine, per-page, non-gamed.
- The homepage's `<lastmod>` uses the *most recent* `lastVerifiedDate` across all 149 cars, computed fresh each build — a defensible proxy for "this listing's underlying data last changed," rather than either a static value or the same always-today problem.
- `buildSitemap()` now takes `{ loc, lastmod }` entries instead of bare URL strings; `main()` builds `sitemapEntries` alongside the existing per-car page-writing loop instead of a separate pass.

**Verified**: rebuilt `dist/`; parsed `dist/sitemap.xml` with Python's `xml.etree.ElementTree` to confirm it's well-formed XML, all 150 `<url>` entries (homepage + 149 cars) carry a `<lastmod>`, and none are missing one. Spot-checked the raw output — homepage and the first several car entries all correctly show `2026-08-21`, matching every entry's current `lastVerifiedDate` (all entries happen to share that date today, from the bulk field-add done earlier this session).

# TODO: Redesigned the OG/Twitter card image and logo.png around the new mark (2026-08-23)

User noticed `assets/og-image.png` (the Open Graph/Twitter/Discord unfurl image) still showed the old two-pixel-car race scene — a completely different visual style from the new split-circle mark, and a leftover from before this session's logo work. Agreed on a full redesign rather than trying to patch pixel art into consistency with a flat modern mark: "No more pixel art. Just a right-size version of our new logo."

- **Rewrote `scripts/og-image-template.html`** — deleted all the pixel-art drawing code (`CAR_RIGHT`/`CAR_LEFT` grids, `drawSprite`, `drawBolt`/`drawBoltGlow`, the retro horizon-glow bars, `mirror`/`recolor` helpers) and replaced it with a single `drawBrandMark(ctx, cx, cy, radius)` function that draws the *exact same geometry* as the real SVG mark (a circle clipped into green/blue halves via `translate`+`scale` into the same 32-unit coordinate space the SVG viewBox uses, then the same bolt polygon points) — just on a `<canvas>` at a chosen scale instead of inline SVG. This guarantees the asset can't visually drift from the real favicon/topbar mark the way the old race scene eventually did.
- **`og` mode** (1200x600): a clean horizontal lockup — mark, then "EV Compare" wordmark, centered together as a block (width computed from `ctx.measureText` rather than a hardcoded guess), with the homepage's own tagline ("View and compare electric vehicles sold in the US") centered below. Plain dark background, no retro/atmosphere effects.
- **`logo` mode** (512x512, README/social-profile scale): just the mark, large and centered, no text.
- Updated the file's own top comment, which still described the (now nonexistent) divergence between this asset and the real mark.

**A real bug, caught by the user, not assumed away**: after generating both PNGs (via the browser tooling's `canvas.toDataURL()`, since there's no local headless-Chrome CLI in this environment) and sending them over, the user said the OG image looked right but the logo "looks odd" and couldn't say more precisely why. Rather than guess at a design tweak, inspected the actual file's PNG byte structure directly (walked the chunk table with Python) and found it was genuinely corrupted — the IDAT stream cut off mid-file instead of ending in a proper `IEND` chunk. Root cause: the logo's base64 `toDataURL()` output was short enough to return inline in a tool result rather than auto-saving to a file (unlike the larger OG image, which safely round-tripped through an auto-saved file), and hand-transcribing that long inline string through a Bash heredoc silently dropped/corrupted part of it. Fixed by forcing the same reliable file-based path for the small case too — padded the JS return value past the auto-save size threshold, decoded the real payload back out of the resulting file with Python, and verified the chunk table walks cleanly to a real `IEND` before trusting it — then re-sent the corrected file, which the user confirmed. Lesson: verify binary asset integrity structurally (chunk table, hash, whatever's applicable) before treating a "looks odd" report as a design problem, rather than iterating on the visual first.

**Verified**: rebuilt `dist/`; confirmed both `assets/og-image.png` (1200x600) and `assets/logo.png` (512x512) are valid PNGs with clean chunk tables ending in `IEND`, and that `dist/assets/` picked up both via the existing `cpSync` step. Visually confirmed both renders via direct file inspection (not just a browser screenshot, which can't be trusted at odd viewport sizes — see the earlier follow-up in this same session where the preview pane's minimum size made a correctly-sized canvas look mispositioned).

**Same-day follow-up — cache-busted the og:image URL itself**: pushed and deployed, but the user's live Discord test still showed the old pixel-art image 10+ minutes later, even after busting the *page's* own unfurl cache with a `?v=2` query string. Root cause: Discord (and most platforms) cache a fetched `og:image` by its own exact URL, separately from however aggressively they revalidate the page that links to it — bumping the page's URL doesn't force a re-fetch of an unchanged image URL.

- Added `ogImageVersion` to `scripts/prerender.mjs` — first 10 hex chars of a sha256 of `assets/og-image.png`'s actual bytes, computed fresh at build time (same content-hash philosophy already used for `data/evs.json`'s `hash` field — changes if and only if the file's content actually changes, nothing to remember to bump by hand).
- Appended `?v=${ogImageVersion}` to the `og:image`/`twitter:image` URL in both places it's built: `pageFor()`'s `ogImage` (all 149 car pages) and — new — `buildHomepage()`, which previously copied `index.html`'s two hardcoded image-URL meta tags through completely unmodified; now does a targeted `.replaceAll()` on that literal URL string alongside its existing JSON-LD injection.
- Confirmed the computed version (`9b1be8e7c4`) matches `sha256sum assets/og-image.png`'s first 10 characters exactly, and that it now appears identically in both `dist/index.html` and every car page's `og:image`/`twitter:image` tags.
- Not yet re-verified against a live Discord unfurl at the time of this entry — pending another deploy + the user's own live test.

**Confirmed working**: user tested live in Discord after deploy — new og:image showed up correctly.

# TODO: Moved the detail-modal Share button to the header, added an icon (2026-08-27)

User feedback: the Share button was buried at the very bottom of the modal, past the entire spec table/links/notes — asked to move it up next to the model name, and to consider an icon since there's no unambiguous "share" emoji to reach for instead.

- **`js/render.js`**: wrapped the title in a new `.modal-header-row` (flex, `align-items: center`, gap — not `space-between`, so the button sits right after the title text rather than stretching to the far edge, which would otherwise put it in the same corner as the circular `×` close button) and moved `#modalShareBtn` into it. Removed it from `.modal-actions`, which now holds just the Add/Remove-from-compare button.
- **Icon**: hand-drawn inline SVG (`SHARE_ICON` constant) — the standard "upward arrow escaping an open-top tray" glyph (the iOS/generic share icon), matching this app's existing convention of hand-drawn SVG rather than an icon library or emoji (confirmed there isn't a clean single-emoji match for "share" either, per the user's own read).
- **`css/styles.css`**: added `.modal-header-row` (with a nested override zeroing `.modal-title`'s own `margin-bottom` when inside it, since `.modal-title` is also reused unwrapped on the static per-car page's `<h1>` and shouldn't change there) and `.modal-share-btn` (`inline-flex` so the icon and text align on one line).
- Bumped `render.js` v18→v19 (import + markup change) and its importer `app.js` v37→v38, plus `styles.css` v21→v22, with both referenced from `index.html`/`scripts/prerender.mjs`.

**Verified**: rebuilt `dist/`; opened a car's detail modal live and confirmed via screenshot the Share button now sits directly beside the model name (icon + "Share" text), clear of the close button, with the spec table/links/notes below and only "Add to compare" remaining in the bottom action row. Clicked the button directly — fires without error. Checked console/network logs and confirmed zero errors from this change (one stale 404 in the log was a leftover from unrelated earlier-session debugging navigation, not this change — traced via the network log entries, which show every actually-relevant asset for this change, `styles.css?v=22`/`app.js?v=38`/`render.js?v=19`, loading 200 OK).

**Same-day follow-up — same treatment for the compare-grid Share button**: the compare view's own Share button (next to "Clear all") was still plain text. Renamed `.modal-share-btn` → the more general `.icon-btn` (nothing modal-specific about `display:inline-flex;align-items:center;gap:6px`) in `css/styles.css` and its one reference in `js/render.js`, then added the identical hand-drawn share-icon SVG inline to `#shareCompareBtn` in both `index.html` and `scripts/prerender.mjs` (that button is static markup in the shared app shell, not JS-templated like the modal's, so the icon had to be inlined directly rather than referencing the `SHARE_ICON` JS constant). Bumped `render.js` v19→v20 (class rename), `app.js` v38→v39 (its `render.js` reference), `styles.css` v22→v23.

**Verified**: rebuilt `dist/`; selected two cars, opened compare view, and confirmed via screenshot the Share button in the compare header now shows the same icon+text treatment as the modal's. Clicked it directly — fires without error. Confirmed via network log that every changed asset (`styles.css?v=23`, `app.js?v=39`, `render.js?v=20`) loaded 200 OK on a fresh navigation.

# TODO: Fixed ambiguous remove-X ownership in the compare grid (2026-08-27)

User's screenshot showed the issue clearly: each car's remove (×) button was floated to the full width of its `<th>`, which — since table columns auto-size wider than their actual content — put real visual distance between a car's info block and its own × button, closer to looking like it belonged to the *next* car. Asked for either a visual "box" per car or moving the × closer.

- **`js/render.js`**: wrapped the title and the remove button together in a new `.compare-col-header-row` (flex, `justify-content: space-between`), so the × always sits directly against its own car's title rather than wherever `float: right` happened to land it across a variable-width cell.
- **`css/styles.css`**: added a `border-left` on every table cell except the first column (the sticky row-label column) — a vertical divider running from the header straight down through every data row, so each car reads as one continuous lane and there's no ambiguity scanning any row, not just the header. Removed `.compare-col-remove`'s now-unnecessary `float: right`.
- Bumped `render.js` v20→v21, `app.js` v39→v40 (its `render.js` reference), `styles.css` v23→v24.

**Verified**: rebuilt `dist/`; selected 2 cars in the live app and confirmed via screenshot that each × now sits immediately next to its own car's title, with a clean vertical divider separating the two columns all the way down through every spec row. Clicked a × directly — `compareCount` correctly went from 2 to 1. Confirmed via network log that `styles.css?v=24`/`app.js?v=40`/`render.js?v=21` all loaded 200 OK on a fresh navigation, no console errors introduced by this change.

# TODO: Excluded the blurred background from find-in-page while the detail modal is open (2026-08-27)

User reported: searching (Ctrl/Cmd+F) for a spec while the detail modal is open — e.g. "heat pump" — also highlights matches in the blurred card-grid background behind it. Root cause: `.modal-backdrop`'s `backdrop-filter: blur(3px)` is purely a rendering effect; it doesn't touch the DOM's actual interactivity, so the browser's native find-in-page (which works off the accessibility tree, not pixels) still happily matches and highlights text back there.

- **`js/app.js`**: toggles the HTML `inert` attribute on `.topbar` and `.layout` (the two visible siblings of `#detailModal` — everything in the app shell except the modal itself) in `openDetail()`/`closeModal()`, the single choke point both hold (confirmed via grep — nothing else touches `detailModal.hidden`). `inert` is a standards-based, broadly-supported (Chrome/Edge 102+, Firefox 112+, Safari 15.5+) way to pull a subtree out of the tab order, the accessibility tree, *and* native find-in-page all at once — no ARIA hand-rolling, no custom find-interception logic.
- Bumped `app.js` v40→v41.

**Verified**: rebuilt `dist/`; opened a car's detail modal live and confirmed `document.querySelector('.topbar').inert`/`'.layout'.inert` are both `true` while it's open. Directly tested the actual mechanism find-in-page relies on: called `.focus()` on a background button (`resetFiltersBtn`) while the modal was open — the browser refused, `document.activeElement` stayed `BODY` — then closed the modal and confirmed the same button became focusable again (`inert` back to `false` on both elements). No console errors introduced; confirmed `app.js?v=41` loaded 200 OK.

# TODO: Data sanity audit — classification, coverage gaps, scope (2026-08-27)

User asked for a sanity check of the data itself: missing models/trims, missing fields worth
sourcing, and anything failing a smell test. Findings and the queue that came out of it.

## 1. `bodyStyle` "SUV" vs "Crossover" is not a real distinction — decide and fix

The user spotted this (why is the Mach-E not a Crossover? why is EX30 an SUV but EC40 a
Crossover?). It's worse than inconsistent: **no field in the dataset separates the two.**
Every numeric range overlaps —

| | Crossover (6) | SUV (95) |
| --- | --- | --- |
| ground clearance | 5.3–7.0 in | 5.2–9.8 in |
| max cargo | 42.6–55.5 cu ft | 31.9–120 cu ft |
| max passengers | 5 | 5–7 |
| MSRP | $29,990–64,995 | $32,975–180,000 |

and the specific pairs are *inverted*, not merely arbitrary:

- **EX30 (SUV) vs EC40 (Crossover)** — same make, both 7.0in, but the EC40 has *more* cargo
  (42.6 vs 31.9) while sitting in the smaller-sounding bucket.
- **Mach-E (SUV) at 5.2in** is the lowest-riding vehicle in *either* bucket.
- **Ioniq 5 (SUV) and EV6 (Crossover)** are E-GMP platform siblings at identical 6.1in.
- 16 "SUV" records have less cargo than the largest "Crossover".

The industry definition doesn't rescue it either: crossover = unibody, SUV = body-on-frame,
and essentially every EV here is unibody — applied strictly, nearly all 95 SUVs are crossovers.

**Recommended fix — don't invent our own rule, adopt EPA's.** `fueleconomy.gov` already
assigns every US-market vehicle an official size class, it's the source we already cite for
range, and it's on a **REST API** so this is a script rather than a research slog:

```
https://www.fueleconomy.gov/ws/rest/vehicle/{id}   ->  XML incl. <VClass>
```

Verified by hand against three records:

| record | EPA `VClass` |
| --- | --- |
| Volvo EX30 (id 48450) | Small Sport Utility Vehicle 2WD |
| Ford Mustang Mach-E (id 50204) | Small Sport Utility Vehicle 2WD |
| Hyundai Ioniq 9 (id 49661) | Standard Sport Utility Vehicle 2WD |

Note it resolves the exact case in dispute: EX30 and Mach-E land in the *same* class.

- [x] **Done 2026-08-28.** `epaSizeClass` added to all 149 records, 126 populated from
      `npm run fetch-epa` (new), 23 null for want of an EPA id. EPA's drivetrain suffix is
      stripped since that isn't size. Distribution: 43 Small SUV, 35 Standard SUV, 11 Large
      Cars, 9 Midsize, 8 Compact, 7 Standard Pickup, 4+2 Station Wagons, 3 Special Purpose,
      2 Subcompact, 2 Minivan.
- [x] **Done 2026-08-28 — and it wasn't a blind merge.** EPA classes split the six: EV6 ×2 and
      EC40 ×2 are *Small Sport Utility Vehicle* → **SUV**, but both Leafs are *Small Station
      Wagon*, which is what our existing Hatchback records map to → **Hatchback**. Counts went
      SUV 95→99, Hatchback 9→11, Crossover 6→0.
- [x] Crossover hub dropped (it fell out automatically — `buildHubs` requires ≥5 records).
      `/electric-crossovers/` is retired; sitemap 186→185.
- [x] **Size-class filtering done 2026-08-28.** `epaSizeClass` registered in `FIELDS`, which
      surfaces it in the sidebar filter, the compare table, the detail modal and the
      prerendered spec tables in one change. Verified: filtering to "Small SUV" gives 43 of 149.
- [x] *(Closed 2026-12-30: both size pages are live)* **Size-class hubs still to do.** Now trivial — `/small-electric-suvs/` is
      `c => c.bodyStyle === "SUV" && c.epaSizeClass === "Small SUV"`, or just the class alone.
      Candidates by size: Small SUV 43, Standard SUV 33, Large Car 11, Midsize Car 9. Note 25
      records have no `epaSizeClass` (no EPA id), so any size hub silently excludes them —
      worth an id-backfill pass first, or accepting the gap knowingly.

**Caveat to accept going in:** EPA gives only two SUV tiers (Small / Standard), not
small/mid/large. That's coarser than ideal but it is authoritative, citable, needs no judgment
calls from us, and self-corrects if EPA reclassifies. Inventing our own three-tier rule means
defending every borderline case forever — which is exactly the trap `bodyStyle` is in now.

Also worth a look while we're in that API: it returns 100+ fields per vehicle and may cover
some passenger/luggage-volume gaps for free.

## 2. Research queue — fields worth sourcing, in priority order

Counts are `null` (genuinely unresearched) out of 149.

Updated 2026-08-28. Every count below is what remains **after** the ground clearance, heat pump
and top speed batches; each remaining record has a `notes` line explaining why it is blank, so
these are the hard residue rather than unstarted work.

- [x] *(Closed 2026-12-30: counts out of date; run `npm run check-site` and see "Open now")* **`performance.zeroTo60Sec` — 6 null** (was 15).
- [x] *(Closed 2026-12-30: top speed stays off the site, so no longer researched)* **`performance.topSpeedMph` — 17 null** (was 38). Roughly half are GM, which publishes no
      top speed at all; the rest are new models the spec databases have not picked up.
- [x] *(Closed 2026-12-30: counts out of date; run `npm run check-site` and see "Open now")* **`charging.heatPump` — 11 null** (was 56). What is left is mostly cases where sources
      actively contradict each other, not cases nobody has looked at — Kona Electric (US review
      says no, UK/Canada say yes), VF9, Lexus RZ/ES, Ariya.
- [x] *(Closed 2026-12-30: counts out of date; run `npm run check-site` and see "Open now")* **`groundClearanceIn` — 10 null** (was 49), +8 correctly `"N/A"` for air suspension.
- [x] *(Closed 2026-12-30: counts out of date; run `npm run check-site` and see "Open now")* **`epaSizeClass` — 14 null.** Blocked on the 15 records with no EPA id; `npm run
      find-epa-id` proposes candidates, and most of those 15 are simply absent from EPA.

Follow-on, harder:

- [x] **`charging.nacsAdapter` — done, and it was never as gappy as this file claimed.** The
      "62 null / 69 null" figures recorded here were wrong: they counted the 62 NACS-native cars
      that **deliberately omit the key**, which `SCHEMA.md` has always instructed. Checked
      2026-08-28: all 87 CCS1 records carry it, all 62 NACS-native records omit it, zero
      mismatches. `available` is 100% filled (82 true, 5 false). `costUsd` has 7 nulls, and 5 of
      those are `available: false`, where no price is the correct answer. The only genuine gap is
      the Subaru Solterra pair, where the manufacturer has not published a price — already
      documented in `SCHEMA.md` as exactly that case.

      **Scope clarified 2026-08-28 (user's call):** this field means a **DC fast-charge adapter**
      — the NACS-to-CCS1 kind that gets a CCS1 car onto a Supercharger or Rivian Adventure
      Network stall. A separate NACS-to-J1772 adapter exists for AC/Level 2 and **no single
      adapter does both**. The AC one is deliberately untracked, since the DC adapter is what
      decides whether a car can road-trip on a NACS network. Now said in three places: the two
      UI labels are "NACS DC Adapter" / "NACS DC Adapter Cost", the hub intro spells out the
      AC/DC split, and `SCHEMA.md` carries the full reasoning.

**Decided 2026-08-28 — two deleted, one kept.** `techFeatures.cupholders` (139/149 null) and
`techFeatures.usbPorts` (typeC/typeA/total, ~92 null) are **removed** from the schema, the data and
the field registry. Nobody picks an EV on cupholder count, and a field that is 93% null is worse
than no field — it renders as a column of dashes in the compare table.

`driverAssist.handsFreeDriving.subscriptionUsdPerMonth` (128 null) is **kept**, despite being the
emptiest of the three, because its emptiness is meaningful rather than incidental: it is only ever
populated when hands-free driving is available at all, so the null tracks a real fact about the
car. Where it does have a value it answers a question a shopper actually asks — the system exists,
but is it $25/mo or $99/mo? Sparse-because-conditional is not the same as sparse-because-tedious,
and only the second is worth deleting.

## 3. Missing models and trims

Model coverage is strong (29 makes / 83 models). **The real gap is trim depth: 1.8 trims per
model** — 19 models list a single trim, only 2 list three. Real lineups run 3–5.

- [x] *(Closed 2026-12-30: car retired)* **Volvo EX40** — already flagged in the 2026-08-20 EC40 research above as a real,
      distinct, on-sale model (~$55,150) missing entirely. Still missing. Worth doing first
      since it's already researched enough to know it belongs.
- [x] *(Closed 2026-12-30: on the watch list under "New EVs to add")* **Kia EV4** — sedan, was slated for early-2026 US dealerships. Verify it actually shipped.
- [x] *(Closed 2026-12-30: done model by model in the December 2026 updates)* Trim-depth pass on the 19 single-trim models, prioritising high-volume ones
      (Rivian R1T has one trim; BMW iX3, Jeep Wagoneer S, Genesis GV70/G80 likewise).

## 4. Scope decision: BEV only — EREV and PHEV are out

User's call, recorded so it doesn't get relitigated: **this site covers battery-electric
vehicles only.** Range-extended EVs (Ram 1500 REV, Scout Traveler/Terra, and the growing 2026–27
EREV wave) are out of scope, as are plug-in hybrids.

This is a scope boundary, not an omission — but nothing currently says so, and `SCHEMA.md` has
no concept of a range extender, so a consumer of the CC0 dataset would read the absence as a
gap rather than a decision.

- [x] **Done 2026-08-27.** Stated on `/data/` ("What counts as an EV here") and in `SCHEMA.md`
      ("Scope: battery-electric only"), both naming Ram 1500 REV / Scout Traveler explicitly so
      the absence reads as a boundary rather than missing research.

## 5. Checks that passed (recorded so they don't get re-run)

- **Efficiency outliers all verified real.** Ran EPA miles ÷ usable kWh across every record and
  chased all five outliers. The Hummer (1.52 mi/kWh), E-Transit (1.77) and Lucid Air Pure
  (5.00) are genuine characteristics.
- **The Tesla Standard trims are correct — this was a false positive.** Model 3 Standard and
  Model Y Standard both showing 321mi / 60kWh looked like a copy-paste (identical figures for a
  sedan and an SUV; 5.35 mi/kWh would beat the Lucid). Checked both cited EPA stickers
  (id 50251, id 50040): **both really are 321 miles**, and the 60 kWh is right too — it's a
  64 kWh LFP pack, 60.5 usable. Don't "fix" these.
- **No duplicate records** (same make+model+trim+year).

## 6. RESOLVED — `towCapacityLbs` uses `0`, never `"N/A"`, and that is correct

Settled 2026-08-28. `0` is a real rating, not a gap: the Mustang Mach-E is literally rated to tow
0 lb. `data/SCHEMA.md` now documents that `0` covers both a published zero and "no US rating
published at all", with `notes` saying which. See the tow-rating batch at the end of this file.

# TODO: 0–60 research batch — 15 nulls (2026-08-27, in progress)

`performance.zeroTo60Sec` is one of the four card stats as of today, so each null renders a
dash in a prime slot on 10% of cards. 15 records, batched by research affinity (same
make/platform usually resolves in one lookup).

Rules, per `data/SCHEMA.md`: only fill from a reliable US-spec source for **that trim** —
manufacturer spec page or a named review that states the trim. Do **not** borrow a figure from
a different trim, a different model year, or a EU-spec page. If nothing solid turns up, leave
`null` and note what was searched, so the next pass doesn't repeat it.

Tick each box and record the value + source as it lands, so this is resumable mid-batch.

### Batch A — Cadillac (3)
- [x] `cadillac-lyriq-2025-luxury-rwd` — **5.7s** (Car and Driver, via SlashGear)
- [x] `cadillac-optiq-2025-luxury-awd` — **5.9s** (Edmunds tested; Hagerty/MotorWeek agree)
- [x] `cadillac-optiq-2025-sport-awd` — **5.9s** (same 300hp AWD powertrain as Luxury)

### Batch B — GM trucks (3)
- [x] *(Closed 2026-12-30: car retired)* `chevrolet-silverado-ev-2026-wt-standard-range` — **left null.** Only figure findable is
      "under 6 seconds, per company representatives" — a bound, not a number. Don't guess 5.9.
- [x] *(Closed 2026-12-30: now the 2027; tracked in "GMC batch")* `gmc-hummer-ev-2026-pickup-3x` — **left null, and flagged a separate problem.** Figures
      found were 3.3s (measured, a 3X test vehicle) and 2.8s (Carbon Fiber Edition, 24-module
      battery) — different configurations, neither cleanly ours. See the horsepower note below.
- [x] `gmc-sierra-ev-2026-denali-extended-range` — **4.5s** (GMC, tied explicitly to the 645hp
      Extended Range; Max Range at 760hp is also 4.5s, so the figure isn't trim-ambiguous)

### Batch C — Hyundai (3)
- [x] `hyundai-ioniq-9-2026-s-rwd` — **8.4s** (stated for the 215hp single-motor RWD S)
- [x] *(Closed 2026-12-30: moved to "Open now")* `hyundai-kona-electric-2025-se-fwd` — **left null.** No published figure found for the
      133hp/48.6kWh standard-range car at all, in any model year. Don't re-search without a
      new source.
- [x] *(Closed 2026-12-30: moved to "Open now")* `hyundai-kona-electric-2025-limited-fwd` — **left null, borderline.** Found 7.0s for the
      201hp car, but from a *2024* InsideEVs test. Powertrain is reportedly unchanged for 2025,
      so this is probably right — but that's inference, and the repo's own precedent (the
      2026-08-20 Mach-E note) is to leave a cross-model-year figure null. Fill it if a
      2025-specific source turns up.

### Batch D — Nissan Leaf (2)
- [x] `nissan-leaf-2026-s-plus-fwd` — **7.2s** (measured, 2026 Leaf; S+/SV+ share the powertrain)
- [x] `nissan-leaf-2026-sv-plus-fwd` — **7.2s** (same 214hp/72kWh powertrain as S+)

### Batch E — Toyota bZ / Subaru Uncharted (2)
- [x] `toyota-bz-2026-xle-fwd` — **8.0s** (stated for the 168hp base FWD)
- [x] *(Closed 2026-12-30: now the 2027; tracked in "Subaru batch")* `subaru-uncharted-2026-premium` — **left null; no figure exists.** Subaru did not provide
      an acceleration estimate for the FWD Premium and no FWD car was available at the press
      launch. Only the dual-motor Sport has a figure (~just under 5s). **Do not re-search** —
      this isn't a gap in our research, it's unpublished.

### Batch F — Acura (1)
- [x] *(Closed 2026-12-30: car retired)* `acura-zdx-2024-a-spec-rwd` — **left null.** Every figure found is for the dual-motor
      cars (Type S 4.6s, "under 5s" for dual-motor generally). Nothing published for the
      single-motor 358hp RWD, including in Acura's own spec release.

### Batch G — Mercedes (1)
- [x] `mercedes-benz-eqe-suv-2025-350-plus` — **6.4s** (stated for the 288hp 350+; 350 4MATIC
      is 6.2s and 500 4MATIC 4.7s, so the figure is trim-specific)

**Expect a partial close.** The gap skews toward mainstream models (Kona, bZ, Uncharted, Leaf)
where manufacturers frequently don't publish a 0–60 at all. Anything genuinely unpublished
stays `null` with a note — that's the correct outcome, not a failure.

## Results
_(appended per batch as work proceeds)_

**Batch A — Cadillac — done, 3/3.** Two traps worth knowing for the remaining batches:

- The first search for the Lyriq RWD returned **4.8s**, which is wrong — that's near the AWD
  figure. Summaries conflate trims freely when a model has several powertrains. Confirmed
  5.7s (RWD, 365hp) vs 4.6s (AWD, 515hp) from Car and Driver before recording.
- The Optiq's powertrain **changed between model years**: 300hp AWD in 2025 (our records),
  440hp in 2026. A 2026-sourced figure would have been wrong for a 2025 record. Always check
  the model year on the source page.

Added `scripts/set-spec.mjs` to make these edits rather than hand-editing a 400KB file: it
edits one line in place, refuses to overwrite a non-null value without `--force` (so a batch
is safe to re-run after an interruption), and bumps that record's `lastVerifiedDate` — which
also means the sitemap's per-URL `lastmod` starts carrying real signal for the first time.

**Batch B — GM trucks — 1/3, and a data bug found.**

Only the Sierra closed. The other two are correct outcomes, not failures:

- **Silverado EV WT Standard Range** — the only figure available anywhere is "under 6 seconds,
  per company representatives". That's a bound, not a measurement. Recording 5.9 or 6.0 would
  be inventing precision the source doesn't have.
- **Hummer EV Pickup 3X** — every figure found belongs to a different configuration: 3.3s for a
  measured 3X test vehicle, 2.8s for the Carbon Fiber Edition with the 24-module battery.

- [x] *(Closed 2026-12-30: replaced by the 2027 entries)* **Root cause found 2026-08-27, and it isn't the horsepower — it's the model year.**
      Both Hummer records are labelled **MY2026** but cite **MY2025** EPA stickers
      (`id=48344` pickup, `id=48348` SUV, both of which return "2025 GMC Hummer EV ... 3X").
      Every figure on those records — 1,000hp, 205kWh, 312mi — is correct *for the 2025 car*
      and correctly sourced. Nothing is internally wrong; the year label doesn't match the data.

      Two ways to resolve, and it's a judgment call worth making deliberately:
      **(a) Relabel to MY2025.** Cheap, and makes each record honest about what it describes.
      But `carPath()` builds URLs from `modelYear`, so `/2026/hummer-ev-pickup/3x/` becomes
      `/2025/...` — an indexed URL disappears, falling through 404.html to the homepage. The
      site has no redirect mechanism.
      **(b) Re-research as MY2026.** Matches the apparent intent (the dataset deliberately
      covers current model years, and a real MY2026 Hummer exists at 830hp / 1,160hp with the
      24-module battery). More work, keeps the URL.
      Left untouched pending that call — this changes public URLs, so it shouldn't be decided
      as a side effect of a research batch.

      *Superseded note:* the earlier reading was — the 3X is 830hp standard, or 1160hp with the optional 24-module
      battery. 1000hp looks like a stale figure from an earlier model year (the original
      Edition 1 was quoted at 1,000hp). Worth re-verifying the whole Hummer record, not just
      this field, and it's probably why the 0-60 couldn't be matched to a configuration.

Third trim-conflation trap in two batches, so it's the rule not the exception: **for any model
sold in multiple powertrain configurations, confirm which one a figure belongs to before
recording it.** So far: Lyriq (RWD vs AWD), Optiq (2025 vs 2026 power), Hummer (3X vs CFE, and
830 vs 1160hp).

**Batch C — Hyundai — 1/3.** Ioniq 9 closed cleanly. Both Konas left null, for different
reasons worth distinguishing: the SE (133hp) has **no** published 0-60 anywhere, while the
Limited (201hp) has a 7.0s figure that is probably correct but comes from a 2024 test. The
second is a judgment call I resolved conservatively — same call the 2026-08-20 Mach-E research
made. If we ever decide cross-model-year figures are acceptable when the powertrain is
demonstrably unchanged, revisit this one first; it's the strongest candidate.

**Batches D–G — done. Final: 9 of 15 filled.**

| filled | left null |
| --- | --- |
| Lyriq Luxury RWD 5.7 · Optiq Luxury/Sport AWD 5.9 · Sierra EV Denali ER 4.5 · Ioniq 9 S RWD 8.4 · Leaf S+/SV+ 7.2 · bZ XLE 8.0 · EQE SUV 350+ 6.4 | Silverado EV WT · Hummer EV Pickup 3X · Kona Electric SE · Kona Electric Limited · Uncharted Premium · ZDX A-Spec RWD |

**The six remaining are the right answer, not unfinished work.** Each was searched and the
reason recorded above. Three categories:

1. **Genuinely unpublished** — Uncharted Premium (Subaru gave no estimate, no FWD press car),
   ZDX A-Spec RWD (only dual-motor figures exist), Kona Electric SE. Don't re-search these
   without a new source appearing.
2. **A bound, not a figure** — Silverado EV WT ("under 6 seconds").
3. **Ambiguous configuration** — Hummer 3X, and see the horsepower bug queued above.

Kona Electric Limited is the one genuinely revisitable case: 7.0s exists but from a 2024 test.

**Predicted at the outset that the gap would skew toward mainstream models where manufacturers
don't publish 0-60 — that held.** The unfilled six are Kona, Uncharted, base-trim ZDX and work
trucks; every premium/performance trim resolved on the first search. Worth carrying into the
heat-pump and ground-clearance batches: expect base and work trims to be the expensive ones,
and budget for a partial close rather than treating leftovers as failure.


# TODO: Automated data audit — `npm run audit` (2026-08-27)

Added `scripts/audit-data.mjs` in response to trim drift proving to be the dominant failure
mode of the 0-60 batch: three near-misses in two batches, every one caught only by hand
(Lyriq RWD handed the AWD figure, Optiq handed a different model year's, Hummer 3X
unresolvable between two configurations). The checks catch that class automatically:

1. **Different power, identical 0-60** across trims of one model. Same power + same figure is
   fine and common, so only differing power flags.
2. **More power but slower** within a model — physically implausible.
3. **Different drivetrain, identical range AND battery** — RWD and AWD essentially never post
   the same EPA range.
4. **Efficiency outside ~1.4–5.6 mi/kWh** — the real band runs from the Hummer (1.52) to the
   Tesla Standard trims on LFP (5.35), so anything outside means range or battery is wrong.
5. **Duplicate record identity.**

Every check is a heuristic. A flag means "look at this", never "this is wrong".

**Run it after every research batch.** Current state — 2 flags, both pre-existing, neither
introduced by today's work:

- [x] **GMC Sierra EV Elevation/Denali sharing 4.5s — cleared, false positive.** GMC publishes
      4.5s across all three power levels (605hp Elevation, 645hp Denali ER, 760hp Denali Max).
      Elevation's 283mi also matches its own source. Nothing to fix.
- [x] **VinFast VF8 Eco/Plus sharing 5.5s — TRUE POSITIVE, fixed.** The Eco had inherited the
      Plus's figure. VinFast's own spec sheet quotes "~6 seconds" for the Eco against "Mid 5
      seconds" for the Plus, and Edmunds renders those as 5.9 / 5.5. Eco corrected to **5.9s**.
      The audit earned its keep on its first run.

Worth extending when a new drift pattern shows up: the point is that each hand-caught mistake
becomes a check, so the same class can't recur silently.


# TODO: Model-year drift — a second audit class (2026-08-27)

The Hummer investigation turned up a failure mode the current audit can't see: **a record's
`modelYear` disagreeing with the model year of its own cited EPA source.** Both Hummer records
are MY2026 carrying MY2025 data and MY2025 sticker links. That's invisible to every in-file
check, because nothing about the record is internally inconsistent — the mismatch only shows
against the external source.

This matters more than one truck. If those two were year-bumped without re-verification,
others may have been. 132 of 149 records cite a specific `fueleconomy.gov` vehicle id, so it
is checkable — just not from inside the file.

- [x] **Done 2026-08-28 — and it found six.** See the results section below.
- [x] **Done.** `npm run audit` now reads `scripts/epa-cache.json` and checks both model year
      and EPA range against source, skipping those two checks cleanly if the cache is absent.

This is the same principle as the trim-drift checks: each mistake found by hand becomes a
check. The difference is that this class needs an external reference, so it belongs in the
research pipeline rather than the offline audit.


# TODO: EPA reconciliation pass — results (2026-08-28)

`npm run fetch-epa` pulled all 126 EPA entries our records cite (122 unique — four ids are
cited twice). Cached to `scripts/epa-cache.json`, which `npm run audit` now reads.

## What it settled

**`epaSizeClass` is populated, and EPA independently confirms Crossover isn't a category.**
Every one of our six "Crossover" records maps to *Small Sport Utility Vehicle* or *Small
Station Wagon* — i.e. EPA files them as small SUVs, exactly as the 2026-08-27 audit argued from
the numbers. The merge is now backed by an external authority rather than our own reasoning.
The remaining SUV/Crossover work is unblocked.

## Six records whose model year disagrees with their own source

- [x] *(Closed 2026-12-30: replaced by the 2027 entries)* **Cadillac Optiq ×2** — we say MY2025, source is the *2026* Optiq entry (id 49951). This
      one is genuinely mixed, not just mislabelled: the record carries **2025 horsepower
      (300hp)** and the **2026 EPA range (303mi)**. The 2026 car is 440hp. So either the EPA
      link is wrong for a 2025 record, or the record is a 2026 car with stale power and price.
      *Note on yesterday's 0-60 work:* the 5.9s added on 2026-08-27 is correct **for the record
      as labelled** (MY2025 / 300hp) and was explicitly checked against the year at the time. If
      these get reclassified to MY2026, 0-60, horsepower, and price all change together — the
      0-60 isn't a separate error.
- [x] *(Closed 2026-12-30: car retired)* **Ford F-150 Lightning Flash and Platinum** — we say MY2026, sources are 2025 entries.
- [x] *(Closed 2026-12-30: replaced by the 2027 entries)* **GMC Hummer EV Pickup 3X and SUV 3X** — we say MY2026, sources are 2025 entries. Already
      root-caused on 2026-08-27; now confirmed as part of a pattern rather than a one-off.

**Still needs your decision, unchanged from yesterday:** relabelling to the source year changes
`carPath()` output and therefore public URLs, and the site has no redirects. Re-researching to
the labelled year keeps URLs but is real work. Six records is small enough to do either way
consistently — worth picking one policy and applying it to all six.

## Two range disagreements

- [x] *(Closed 2026-12-30: replaced by the 2027 entries)* **Tesla Model 3 Performance AWD** — we say 346mi, its EPA entry says 314mi. A 32-mile gap
      is too large to be a rounding or trim-variant difference; one of the two is wrong.
- [x] *(Closed 2026-12-30: settled: EPA's 295 is for 22-inch wheels, ours is the standard wheel)* **Volvo EX60 P6 Plus** — we say 307mi, EPA says 295mi. This is a MY2027 car, so ours may
      predate certification; check whether 307 was a manufacturer estimate.

## Four EPA entries cited by two records each

Niro EV Wind/Wave, Optiq Luxury/Sport, bZ Woodland/Woodland Premium, Bolt LT/RS. Legitimate
where trims share a powertrain and EPA certifies one configuration — but it does mean those
pairs' ranges can never disagree, so a genuine per-trim difference would be invisible. Worth a
glance, not obviously wrong.


# TODO: Six model-year mismatches reconciled (2026-08-28)

Policy applied to all six, chosen once rather than case by case: **make the record's label agree
with its own data and its own source.** What settled each was EPA's menu API — which model years
it has actually certified per model:

| model | EPA 2025 | EPA 2026 |
| --- | --- | --- |
| F-150 Lightning | 5 entries | **none** (Mach-E has both, so this isn't a coverage gap) |
| Hummer EV | 8 entries | **none** |
| Optiq | **none** | 6 entries |

**Hummer EV Pickup 3X / SUV 3X, F-150 Lightning Flash / Platinum → relabelled MY2026 → MY2025.**
Every figure on those four already matched the 2025 car and its 2025 EPA entry; only the year
was wrong. `id` was regenerated too, since it embeds the year (`catalogId` is the stable public
identifier for share links, so nothing external breaks).

**Cadillac Optiq Luxury / Sport AWD — year was right, range was wrong.** These are genuinely
MY2025 cars: 300hp AWD at $52,895 / $53,495 matches the 2025 spec, whereas the 2026 is 315hp
RWD base at $52,395 with 440hp AWD costing $3,500 more. The error was the range — **302mi is
the 2025 figure, 303mi is the 2026's**, and the record had taken 303 along with a 2026 EPA link.
Range corrected to 302, and `links.epaWindowSticker` **removed** rather than left pointing at
the wrong model year: EPA has no 2025 Optiq entry to repoint it at. `range.source` now cites
Edmunds' 2025 range page instead.

**Bonus catch: Tesla Model 3 Performance AWD, 346mi → 314mi.** Its own cited EPA sticker says
314; 346 is the Long Range figure. That's trim drift again, found by the EPA-range check rather
than the sibling-comparison one — worth noting that the two checks catch the same class from
different angles.

## Four public URLs changed

    /2026/f-150-lightning/flash/     -> /2025/f-150-lightning/flash/
    /2026/f-150-lightning/platinum/  -> /2025/f-150-lightning/platinum/
    /2026/hummer-ev-pickup/3x/       -> /2025/hummer-ev-pickup/3x/
    /2026/hummer-ev-suv/3x/          -> /2025/hummer-ev-suv/3x/

The old paths have no redirect; they fall through `404.html` to the homepage. Accepted as the
cost of correctness — these pages are days old with minimal index presence, and `npm run
sync-urls` updated the committed `models[].url` values automatically, which is the tooling
working as designed.

## Left flagged deliberately

- [x] *(Closed 2026-12-30: settled: EPA's 295 is for 22-inch wheels, ours is the standard wheel)* **Volvo EX60 P6 Plus — we say 307mi, EPA says 295mi. Not a wrong value; a specificity
      mismatch.** EPA's only P6 entry is *"22 Inch Wheels"*, and our record lists
      `wheelSizesIn: [20, 21]`. Smaller wheels genuinely give more range, so 307 is plausible
      for our configuration — but the cited source describes a different one. Resolving it means
      deciding what the record represents (which wheel spec), so it wants a decision rather than
      a guess. The sibling P10 matches EPA exactly, which supports the wheel explanation.

## Coverage question this opens

- [x] **MY2026 Hummer: researched 2026-08-28, not added.** Superseded 2026-12-28: the Hummers went straight to MY2027
- [x] MY2026 F-150 Lightning is **not** a gap: Ford has ended all-electric Lightning production
      and the successor is an EREV, which this dataset excludes by scope.


# TODO: 2026 GMC Hummer EV — researched, deliberately not added yet (2026-08-28)

Checked whether it qualifies for a `"Pending"` EPA range per `SCHEMA.md` (which requires the
car to be *otherwise on sale now*). **It does qualify** — both Pickup and SUV are orderable
through dealers with published pricing, and EPA has certified no 2026 Hummer at all, which is
exactly the Porsche Cayenne Electric precedent.

**Not added anyway, on completeness grounds.** I could source **11 of 44 fields**; the existing
2025 record has **35 of 44**. A record a quarter filled would render as dashes across its card,
the compare table and its own detail page — worse than the 2025 record that already represents
the Hummer.

The tempting shortcut is to copy the ~33 body-and-features fields from the 2025 record, since a
Hummer's door count and cargo volume don't change with a battery module count. **Deliberately
not doing that.** It is the same reasoning that produced the Optiq's mixed record (2025 power,
2026 range) and the VF8's inherited 0-60 — both found by audit this week. Carrying fields over
wholesale onto a fresh record, then stamping today's `lastVerifiedDate` on them, would assert a
verification that didn't happen.

## Verified 2026 facts, so a future pass doesn't re-research them

| | Pickup | SUV |
| --- | --- | --- |
| 2X (20-module, 2 motors) | $99,895 | $99,895 |
| 3X (20-module, 3 motors, **830hp**) | $107,995 | $107,995 |
| 3X + 24-module (**1,160hp**, 212 kWh usable) | $117,990 | not offered |
| Carbon Fiber Edition | — | $124,900 |

- **DC fast charging:** 800V architecture, up to 300 kW. AC: 19.2 kW onboard charger.
- **GM-estimated range** (not EPA, so `range.epaMiles` must be `"Pending"`, not these):
  Pickup 3X 20-module w/ Extreme Off-Road Package 297mi; 3X 24-module 345mi; SUV up to 315mi.
- **0-60:** 3.3s (Pickup 3X test vehicle), 3.5s (SUV 3X test vehicle), 2.8s (Carbon Fiber
  Edition w/ 24-module, Watts to Freedom). ⚠️ None of these state which battery configuration
  the 3X figures used — the same ambiguity that left the 2025 record's 0-60 null. Don't record
  one without pinning the config.
- Prices rose during MY2026 (GM Authority, Jan 2026) — re-check pricing when adding.

## To actually add it

- [x] (superseded by the MY2027 rebase, 2026-12-28) Research the ~33 remaining fields against 2026 sources: battery kWh for the 20-module
      pack, cargo volumes, seating, doors, tow rating, wheel sizes, and the comfort/tech/driver-
      assist booleans. `gmc.com` and `edmunds.com` both return 403 to our fetcher, so this needs
      a different route than the other batches used.
- [x] (superseded) Then add Pickup 3X and SUV 3X for MY2026, with `range.epaMiles: "Pending"`, keeping the
      MY2025 records — both years genuinely exist and the 2025 ones are correctly sourced.

# TODO: Ground clearance research batch — 49 nulls (2026-08-28, in progress)

Picked over the heat-pump gap (56 null) because it's far more concentrated — Audi 9, BMW 8,
Mercedes 8 is half the batch in three makes — and because it's a published number rather than a
boolean that spec sheets routinely omit.

**49 nulls across 31 distinct models.** Ground clearance rarely varies by trim within a model,
so one lookup usually closes several records — but confirm that per model rather than assuming
it (an air-suspension or off-road variant can differ, and 8 records are already correctly
`"N/A"` for exactly that reason).

Same sourcing rules as the 0-60 batch: a reliable US-spec figure for that model year, no
borrowing across model years or from EU-spec pages (which quote mm and sometimes a different
suspension setting). Leave `null` and note what was searched if nothing solid turns up.

Watch for the trap that recurred three times in the 0-60 batch: **figures quoted for a
different variant of the same model.** Ground clearance is especially prone to it because
adaptive/air suspension quotes a range, and off-road packages raise it.

### Batch A — Audi (9 records, 6 models) — DONE, 9/9
- [x] Q4 e-tron — Premium 45, Premium Plus 55 quattro — **7.1 in** (180 mm, standard suspension)
- [x] Q6 e-tron — Premium quattro — **7.2 in** (184 mm, standard suspension)
- [x] Q8 e-tron — Premium quattro — **6.9 in** (176 mm, air suspension default height)
- [x] SQ6 e-tron — Premium quattro — **6.5 in** (164 mm, sport suspension)
- [x] e-tron GT — S Premium Plus quattro, RS performance — **4.9 in** (125 mm, air suspension base height)
- [x] A6 e-tron — Premium, Premium Plus quattro — **5.6 in** (143 mm, standard suspension)

### Batch B — BMW (8 records, 5 models) — DONE, 8/8
- [x] i4 — eDrive40, M60 xDrive — **4.9 in** both
- [x] i5 — eDrive40 **5.7 in**, M60 xDrive **5.4 in**
- [x] i7 — xDrive60 **5.4 in**
- [x] iX — xDrive60, M70 xDrive — **8.8 in** both
- [x] iX3 — 50 xDrive **6.9 in**

### Batch C — Mercedes-Benz + Maybach (9 records, 5 models) — 3/9, rest unpublished
- [x] *(Closed 2026-12-30: car retired)* EQB — 250+, 350 4MATIC — **not published in US data**, confirmed
- [x] *(Closed 2026-12-30: car retired)* EQE Sedan — 350+, 500 4MATIC — **not published in US data**, confirmed
- [x] EQS Sedan — 450+, 580 4MATIC — **4.8 in** both
- [x] *(Closed 2026-12-30: tracked in "Mercedes CLA and EQE SUV batch")* CLA — 250+ w/EQ, 350 4MATIC w/EQ — **not published in US data**, confirmed
- [x] Maybach EQS SUV — 680 4MATIC — **7.3 in**

### Batch D — Hyundai + Genesis (8 records, 5 models) — 6/8
- [x] Ioniq 9 — S RWD, Calligraphy AWD — **6.9 in** both (S, SE, SEL and Calligraphy all read 6.9)
- [x] Kona Electric — SE FWD, Limited FWD — **5.9 in** both (all four trims read 5.9)
- [x] Ioniq 5 N — N — **5.6 in** (single trim, read directly)
- [x] Electrified G80 — Advanced AWD — **5.5 in** (2024 MY page, the last Edmunds carries; same car)
- [x] GV60 — RWD, AWD, Prestige AWD — **6.3 in** on genesis.com for MY2027 (2026-12-28). The Magma sits lower and Genesis lists it as N/A

**Resume here.** Edmunds began returning 403 partway through this batch, so it was stopped
rather than pushed. The two "reads N in" figures above are for *adjacent trims we do not
carry* and must not be copied across — that is precisely the drift this audit exists to catch.
Re-check `st-402040674`/`st-402040677` (Kona SE/Limited) and the Ioniq 9 S and Performance
Calligraphy style ids, confirming the trim from each page's `<title>` before writing.

### Batch E — Ford + GM (6 records, 4 models) — DONE, 6/6
- [x] F-150 Lightning — Flash, Platinum — **8.4 in** both
- [x] Mustang Mach-E — Premium AWD Extended Range — **5.7 in**
- [x] Chevrolet Bolt — LT, RS — **5.6 in** both
- [x] GMC Sierra EV — Denali (Extended Range) — **8.2 in** (vs the Elevation's 8.1)

### Batch F — remaining (9 records, 6 models) — 7/9
- [x] Tesla Cybertruck — Cyberbeast — **8.0 in**
- [x] Tesla Model S — AWD, Plaid AWD — **4.6 in** both
- [x] Dodge Charger Daytona — R/T **5.5 in**, Scat Pack **5.6 in** (Dodge's own spec sheet)
- [x] *(Closed 2026-12-30: moved to "Open now")* Lexus ES — 350e FWD, 500e AWD — **not published yet**, brand-new model
- [x] MINI Countryman Electric — SE ALL4 — **7.4 in**
- [x] Porsche Taycan — Turbo S — **4.9 in** (vs the base car's 5.0)

**Expect a partial close, and expect it to skew differently from the 0-60 batch.** That one
failed on mainstream trims; this one is concentrated in German luxury, where US spec sheets
often omit ground clearance entirely and the figures that circulate are EU-spec in millimetres.
Air-suspension cars should end up `"N/A"`, not `null` — that distinction already exists in the
data for 8 records.

## Results

### Batch A — Audi (2026-08-28): 9 of 9 filled

Every Audi record closed. The batch went better than the "expect a partial close" warning
predicted, but not via the sources that warning assumed.

**Sources.** Edmunds, KBB and US News all 403 the fetcher, and Audi's own US press-site PDFs
(`media.audiusa.com/assets/...TechnicalSpecifications.pdf`) extract to nothing but the logo —
they are image-rendered, not text. What worked instead were two independent EV spec databases,
[electrichasgoneaudi.net](https://electrichasgoneaudi.net/models/q6-e-tron/specifications/) and
[EVKX.net](https://evkx.net/models/audi/q6_e-tron/q6_e-tron/), which publish ground clearance
per *suspension type* rather than per trim — exactly the axis that actually moves this number.
Every figure below is corroborated across both, plus a third source where noted. The one
official source that did work was
[audi.com's Q8 e-tron chassis page](https://www.audi.com/en/the-audi-q8-e-tron-until-2025-15069/a-high-level-of-driving-fun-and-comfort-chassis-and-steering-15074),
which states the 176 mm default directly.

**Ground clearance varies by suspension, not by trim.** That is the useful finding for the
remaining batches. For every Audi the figure is fixed by which of standard / sport / adaptive
air is fitted, so the research question per record is "which suspension does this US trim ship
with?", not "what is this trim's ground clearance?". Checked per record rather than assumed:

- Q4 e-tron Premium 45 and Premium Plus 55 quattro both ship standard suspension (180 mm); the
  165 mm sport setup only arrives with the S line package, which neither record represents.
- A6 e-tron Premium and Premium Plus quattro both ship standard suspension (143 mm). Adaptive
  air is optional on Premium Plus and only becomes standard at Prestige (and on the S6), so
  neither of these records gets the 105–145 mm air figure.
- SQ6 e-tron gets sport suspension as standard equipment — hence 6.5 in, *lower* than the Q6
  it is derived from. That inversion is real, not a transcription slip.

**Air-suspension cars got numbers, not `"N/A"`.** The eight existing `"N/A"` ground clearance
records are all wide-range off-road adjustable (Rivian, Hummer, Lucid Gravity, Silverado EV
RST) with no meaningful single height. None of the three air-sprung Audis here are that case:
the Q8 e-tron has an Audi-published 176 mm default (raised +35 mm in off-road mode, +15 mm
beyond that), and the e-tron GT's 125 mm is consistently reported as its base height across
sources with 165 mm as the raised limit. This matches how the dataset already treats air-sprung
cars that publish a nominal — Lucid Air at 4.9 in, Porsche Taycan at 5.0 in, Macan at 7.3 in.

**Not repeated from the 0-60 batch:** no figure here was taken from a different body style of
the same nameplate. The spec databases list Sportback and Avant variants alongside the ones we
carry, and the A6 in particular publishes an Avant-wagon figure — an earlier pass had already
left this record null for exactly that reason. All values above are the Sportback/SUV figures
matching the records we hold.

### Batch B — BMW (2026-08-28): 8 of 8 filled

Every BMW record closed, and unlike Batch A this one has a manufacturer cross-check.

**How it was sourced.** BMW's own press spec sheets *are* real text PDFs (Audi's are
image-rendered), so
[BMW USA's 2024 5 Series technical specifications](https://www.press.bmwgroup.com/usa/article/attachment/T0418778EN_US/624323)
could be decompressed and read directly: `Ground clearance inches 6.1 5.7 5.4` across the
530i / i5 eDrive40 / i5 M60 xDrive columns. The rest came from Edmunds, read in a browser
(their pages 403 a plain fetcher), cross-checked against evspecifications.com.

**A near-miss worth recording.** A search summary reported the i5 eDrive40 at 6.1 in. The raw
table shows 6.1 is the *gas* 530i column — the eDrive40 is 5.7. Reading the four-column
dimensions block directly is what caught it. Every figure below was confirmed from a page whose
own `<title>` names the trim, after an Edmunds style id turned out not to follow listing order
(`st-402097385` is the i4 M60, not the eDrive40).

**Two independent US sources agree on all eight**, and where BMW USA publishes a number it
matches: i5 eDrive40 5.7 and M60 5.4 appear identically in BMW's press sheet and on Edmunds;
i7 xDrive60 5.4, iX3 6.9 and i4 4.9 match evspecifications.com.

**The iX is the one to double-check if it ever looks wrong.** Edmunds and evspecifications'
*US* entry both say 8.8 in for the xDrive60 and the M70. EVKX and evspecifications' *EU* entry
say 8.0 in (202 mm) — that is the coil-spring figure, and US iX models ship adaptive two-axle
air suspension as standard. 8.8 in is the US-market number and is what the rest of this
dataset's convention wants.

### Batch C — Mercedes-Benz (2026-08-28): 3 of 9 filled

**Filled:** EQS Sedan 450+ and 580 4MATIC at **4.8 in** — the whole EQS Sedan line reads 4.8
(450+, 450 4MATIC and 580 4MATIC all match; the AMG EQS is a different 5.3). Maybach EQS SUV
680 4MATIC at **7.3 in**, which agrees with the EQS SUV 450+/580 records already in the
dataset. This closes the "genuinely couldn't confirm a reliable US-specific figure" note left
against the EQS Sedan entries earlier in this file.

**Left null on purpose: EQB (2), EQE Sedan (2), CLA with EQ Technology (2).** Mercedes does not
publish ground clearance for these in the US, and the figures that circulate do not agree:

- EQB — 154 mm from one aggregator, 140 mm (5.5 in) from another.
- EQE Sedan — 134 mm from one, 5.5 in (140 mm) from another.
- CLA with EQ Technology — the ~160 mm figure in circulation is explicitly the **Indian-market
  car, which has taller springs**. Copying it into a US record would be the drift trap in its
  purest form.

Checked and came up empty: Edmunds (no ground clearance row at all for the EQB, EQE Sedan or
CLA — it has one for the EQS, which is why those two closed), KBB, US News, and Mercedes-Benz
USA's own press site, whose EQ releases give length/width/height but no ground clearance. The
closest MBUSA gets is prose: AIRMATIC "can be raised by up to 1 inch," with no baseline stated.

### Batches D, E and F (2026-08-28): 26 of 32 filled

Edmunds recovered after a cool-off and the rest of the crawl ran at a deliberately slower
pace — a wait between every navigation, and a settle delay before reading. Both turned out to
matter (see below). Values are listed against each batch's checklist above.

**Read each trim's own page, never the model default.** The trim-level differences here are
real: the Sierra EV Denali is 8.2 in against the Elevation's 8.1; the Cybertruck Dual Motor is
10.0 in against 8.0 for the Base, Premium and Cyberbeast; the Taycan Turbo S is 4.9 in against
the base car's 5.0. Where a figure *is* uniform, that was established by reading the trims
rather than assuming — all four Kona Electric trims read 5.9, and the Ioniq 9 reads 6.9 across
S, SE, SEL and Performance Calligraphy, RWD and AWD alike.

**A "no such row" result is only trustworthy after the page settles.** The Sierra EV Denali read
as having no ground clearance row on the first attempt and 8.2 in on the second — the first read
landed before that section rendered. Every "not published" verdict below was therefore
re-confirmed with a settle delay, checking that the Exterior Dimensions block itself was present
(Length, Width, Height, Wheelbase all populated) and simply lacked the clearance row.

**Edmunds mechanics worth keeping.** Style ids do not follow trim listing order — `st-402097385`
is the i4 M60, not the eDrive40 — but the page's trim `<select>` carries the id-to-trim mapping
directly, which beats probing ids one at a time. Read the value out of the HTML rather than the
rendered text, since the dimensions section renders collapsed:

    /Ground clearance<\/th><td[^>]*>([^<]+)/

Always print `document.title` alongside the value to confirm which trim answered. Edmunds rate
limits to a 403 after roughly fifteen to twenty requests in quick succession; it clears on its
own, and pacing avoids it entirely. Slugs that cost a 404 before being found: `mercedes-benz/eqb`
(not `eqb-class`), `mercedes-benz/cla`, `chevrolet/bolt` (not `bolt-ev`), `dodge/charger` (not
`charger-daytona`), `mini/countryman` (the electric SE ALL4 is a trim inside it, not its own
model), `genesis/electrified-g80/2024` (no current-year page).

**Dodge came from Dodge.** Edmunds, KBB, JD Power and cars.com all lack a ground clearance row
for the Charger Daytona — cars.com renders it as a literal "N/A". The official Stellantis spec
sheet has it, and its PDF is real text, so it was decompressed and read directly: a two-column
table headed `R/T` and `SCAT PACK` with `Ground Clearance 5.5 (141.3) 5.6 (142.8)`. That is the
2024 preliminary sheet; the 2025 sheet carries the same pair and the car is unchanged.

**A conflict that resolved cleanly.** The MINI Countryman SE ALL4 had three figures in
circulation: 7.4 in, 6.7 in (170 mm) and 5.8 in. JD Power and Edmunds independently give 7.4 in
for exactly this trim; the 170 mm is the European car with Adaptive M suspension, and the 5.8
traces to nothing. Two US sources on the right trim beat two aggregator figures on the wrong one.

### Still open: 10 records, and the reason is the same for all of them

- **Genesis GV60** (Standard RWD, Performance AWD) — no row on Edmunds, and cars.com renders
  "Min Ground Clearance" as "N/A". The 160 mm figure that circulates is EU/AU spec.
- **Lexus ES 350e / 500e** — no row on Edmunds for either electric trim. Brand-new model; the
  figure does not appear to be published yet. (Note while here: Edmunds carries these as **2026**
  and this dataset records them as **2027** — worth a look in its own right.)
- **Mercedes-Benz EQB, EQE Sedan, CLA with EQ Technology** (2 records each) — Mercedes does not
  publish a US figure, Edmunds has no row for any of the three, KBB and US News have nothing, and
  MBUSA's own press releases give length/width/height but no ground clearance. The aggregator
  numbers disagree with each other (EQB 154 vs 140 mm; EQE 134 mm vs 5.5 in), and the CLA's
  circulating ~160 mm is the **Indian-market car, which has taller springs**.

These are genuine publication gaps rather than research failures, so they stay `null`. Worth
one more pass if a manufacturer spec sheet in extractable-text form turns up — that is exactly
what unlocked the Dodge and the BMWs.

## Final tally: 39 of 49 filled

Ground clearance nulls across the dataset went from 49 to 10.

## Audit flag cleanup (2026-08-28)

Three correctness items, all closed. `npm run audit` now reports **no flags**.

### 1. Volvo EX60 P6 — 307mi vs EPA's 295mi. Real citation error.

The record was right and its citation was wrong. `links.epaWindowSticker` pointed at
fueleconomy.gov id **50697**, which is specifically the **"EX60 P6 electric (22 Inch Wheels)"**
entry at 295mi — a different configuration from the one this record describes
(`wheelSizesIn: [20, 21]`, 307mi).

Checked whether EPA simply had a second entry we'd missed: it does not. The 2027 Volvo menu
lists exactly one P6, the 22-inch one, and querying its options returns a single id. EPA has not
published the standard-wheel P6 that Volvo already rates at 307mi. (Contrast the EX90, where
both a base and a "(21 Inch Wheels)" entry exist.)

Fixed by repointing `range.source` and `links.epaWindowSticker` at Volvo's own US spec page and
recording the situation in `notes`. `data/SCHEMA.md` gained a rule for this case, since it will
recur: prefer fueleconomy.gov, fall back to the manufacturer's published EPA figure when EPA has
no entry for the exact configuration, and **never cite a fueleconomy.gov entry whose number
differs from the one recorded** — a link to a page that contradicts the value is worse than no
link at all.

### 2. GMC Sierra EV — Elevation and Denali share 4.5s. False positive, and not the first time.

GMC publishes 4.5s across 605hp, 645hp and 760hp Sierra EV configurations; the heavier Extended
Range pack offsets the extra power, and Edmunds separately measured the Denali Extended Range at
4.4s. Re-confirmed today against GMC's own trim pages.

This had **already been investigated and cleared on 2026-08-27** (see `de88ce7`), and the audit
re-raised it anyway, so the same work got paid for twice. That is the actual defect, and it is
fixed rather than re-diagnosed — see below.

### 3. Lexus ES — we say MY2027, Edmunds says 2026. Both are right.

Lexus's own press release of 2026-08-10 designates the battery-electric ES models **MY2027**;
EPA certified them under **MY2026**, which is what Edmunds mirrors. `modelYear` stays 2027,
following the manufacturer's designation — that is what appears on the buyer's order sheet.

The valuable part was the cross-check. These records cited only a Lexus press-release URL, so
attaching the real EPA entries (ids 50450 and 50452, the standard 19-inch configurations)
verified every range figure we hold against EPA directly: 350e 307mi and 500e 276mi both match
exactly, and the 21-inch figures in `notes` (292 and 272) match EPA's separate 21-inch entries.
The records also picked up `epaSizeClass: "Midsize Car"`, taking the missing-size-class count
from 25 to 23.

### The mechanism: `scripts/audit-cleared.json`

A flag that has been investigated and found legitimate needs somewhere to be recorded, or every
run re-raises it. Each flag now carries a stable key, and that file maps keys to why they were
dismissed and when.

**The keys embed the values the flag was raised over** — `.../605+645hp@4.5s`, `.../MY2027-vs-EPA2026`.
That is the safety catch: change the horsepower or the 0-60 and the key changes with it, the
exception stops matching, and the flag comes back. An exception can only ever silence the exact
situation a person actually looked at. Verified by temporarily moving the Denali to 650hp — the
flag reappeared and the now-unmatched entry was reported as stale.

Two deliberate properties:
- Cleared items are **printed, not hidden** — with the reason and the date — so the audit output
  still shows everything that was ever suspicious.
- An entry matching nothing is reported as **stale**, because that means either the data moved on
  and the exception is dead weight, or a key was mistyped and a live flag is going unsilenced.

### Found while here, not fixed

`data/SCHEMA.md` documents `epaSizeClass` as GENERATED and says to run `npm run fetch-epa`, but
`fetch-epa` only writes `scripts/epa-cache.json` — nothing writes the field back into
`data/evs.json`. The 25 (now 23) records missing it are the visible symptom; the two Lexus
records were filled by hand with `set-spec`. Making `fetch-epa` write back would fix the field
permanently and surface any drift between stored and cached values, but it would touch every
record that cites an EPA id, so it belongs in its own change rather than a flag cleanup.

## epaSizeClass write-back (2026-08-28)

`data/SCHEMA.md` described `epaSizeClass` as GENERATED and told you to run `npm run fetch-epa`,
but that script only ever wrote `scripts/epa-cache.json` — nothing put the value into
`data/evs.json`. The field was hand-filled once during the EPA reconciliation pass and had no way
to stay current. Now `fetch-epa` does the write-back, so the documentation is true and the field
regenerates from the cache on every run.

**The first run confirmed all 125 records that cite an EPA id were already correct** — 0 filled,
0 changed. That is the useful result: the field was right, and it is now *checked* rather than
assumed.

Behaviour worth knowing:

- **EPA is the source of truth.** A stored value that disagrees is overwritten, and every change
  is printed under a heading that says why you should care — a size class moving means either an
  EPA reclassification or a record pointed at the wrong vehicle.
- **A record with no cached EPA entry is never cleared.** It is reported as "not derivable"
  instead. Clearing would have wiped the Volvo EX60 P6, which legitimately cites Volvo rather
  than fueleconomy.gov (EPA has no entry for its wheel package) while still having a known size
  class. Reporting keeps a value the generator cannot vouch for visible rather than quietly
  trusted. That record's `notes` now records where its class came from (EPA id 50697 — size class
  is a property of the vehicle, not the wheel package).
- `--dry-run` previews without writing. `lastVerifiedDate` bumps only on records that actually
  change, so a no-op run doesn't churn 125 sitemap dates.
- Line surgery rather than parse-and-stringify, for the same reason as `sync-urls.mjs` and
  `set-spec.mjs`: `data/evs.json` is hand-formatted (indentation isn't even uniform between
  sibling keys) and reserialising would reflow 400KB into an unreadable diff.

Verified by injecting both failure modes — one record set to `null`, another to a deliberately
wrong `"Minivan"` — and confirming the run filled the first, corrected the second, listed them
under separate headings, and left the file byte-identical to the pre-test snapshot.

**Still 23 records with `epaSizeClass: null`**, and the generator can't help: they cite no EPA id
at all (Rivian, Cadillac, VW ID.4, Honda Prologue, Porsche Cayenne Electric, Tesla Cybertruck and
Model Y L, and others). Backfilling those ids is its own task — it would also extend the audit's
model-year and EPA-range checks to cover them, which is the bigger prize.

## EPA id backfill (2026-08-28) — 9 of 24 assigned, coverage 125 -> 134 of 149

An EPA id is the most load-bearing link in a record: `npm run fetch-epa` keys `epaSizeClass` off
it, and the audit's model-year and EPA-range checks compare against it. A record without one is
unchecked by both. 24 records were in that state.

**First, a check on scope: EPA has no heat pump data.** Pulled a full vehicle record to be sure —
the fields are MPGe, kWh/100mi, charge times, drive, motor, size class, range and CO2, with
nothing thermal at all. Edmunds has no heat pump row either. That field needs manufacturer pages
or an EV-specific database; evspecifications carries it (verified: "Thermal Management:
Liquid-based coolant circulation / Updated heat pump" on the BMW iX) **and carries top speed**,
so a heat-pump crawl there fills two gaps per page — heat pump (56 null) and top speed (38 null).

**Assigned, all nine confirmed by exact range and drivetrain match**, and all nine pass both audit
checks afterwards, which is the real confirmation they point at the right vehicle:

    cadillac-lyriq-2025-luxury-rwd      48691  LYRIQ                     RWD 326mi  Small SUV
    cadillac-lyriq-2025-sport-awd       48692  LYRIQ AWD (11 kW)         AWD 319mi  Small SUV
    fiat-500e-2025-red                  48703  500e                      FWD 149mi  Minicompact Car
    honda-prologue-2025-ex-fwd          49091  Prologue FWD              FWD 308mi  Standard SUV
    honda-prologue-2025-elite-awd       49090  Prologue AWD Elite        AWD 283mi  Standard SUV
    volkswagen-id4-2025-standard-rwd    49155  ID.4                      RWD 206mi  Small SUV
    volkswagen-id4-2025-pro-s-awd       48774  ID.4 AWD Pro S            AWD 263mi  Small SUV
    mercedes-benz-g-class-2026-g580     49687  G 580 with EQ Technology  4WD 239mi  Standard SUV
    mercedes-maybach-eqs-suv-2026-680   49690  EQS 680 4matic Maybach    AWD 300mi  Standard SUV

The write-back built earlier today filled all nine `epaSizeClass` values automatically on the next
`npm run fetch-epa`, which is exactly what it was for. `epaSizeClass` nulls: 23 -> 14.

The Fiat 500e came back as **"Minicompact Cars"**, a class the dataset had never seen, and
`shortSizeClass` threw rather than writing `null` — the fail-loudly design working as designed.
Added to `SIZE_CLASS` and to the enum list in `data/SCHEMA.md`.

### New tool: `npm run find-epa-id [id-substring]`

`scripts/find-epa-id.mjs` proposes candidates for every record lacking an id. It deliberately
**proposes and does not assign** — EPA splits entries by wheel size, charger speed and sub-trim,
so one model can carry twenty ids whose ranges differ by 80 miles, and picking wrong is exactly
the trim drift this dataset keeps hitting. It prints each candidate with drive, range and class,
marks the ones whose range matches the record exactly, and leaves the call to a person.

Two things it has to do that were learned the hard way here:

- **Search modelYear-1 through modelYear+1.** EPA's certification year and the maker's model year
  genuinely disagree — Cadillac ships the Optiq as MY2025 and EPA lists it only under 2026.
- **Match on any word of the model name, not just the whole string.** EPA calls the Mercedes
  G-Class "G 580 with EQ Technology", which shares no substring with what we call it, and files
  the Maybach EQS SUV under make "Mercedes-Benz" rather than "Mercedes-Maybach" (aliased).

### The remaining 15, with the reason each is still unassigned

Most are not research failures — **EPA simply has no entry**:

- **Cadillac Escalade IQ** (2) — absent from EPA's Cadillac list in both 2025 and 2026, which
  carries only the gas Escalade 2WD/4WD/V.
- **Chevrolet Silverado EV RST (Max Range)** — EPA's 2026 Silverado EV entries are all WT or
  unlabelled Ext/Std Range; there is no RST, and nothing rated 460mi.
- **Tesla Cybertruck Cyberbeast** — EPA lists Cybertruck AWD and Dual Motor AWD at 325mi and Long
  Range at 335mi. No Cyberbeast entry, and nothing at our 320mi.
- **Tesla Model Y L** — not in EPA's 2026 Tesla list (Long Range AWD/RWD, Performance, Standard).
- **Ford E-Transit** — no Transit entry of any kind in EPA's Ford list.
- **Porsche Cayenne Electric** (2) — absent from EPA entirely, which is consistent: both records
  already carry `range.epaMiles: "Pending"`.
- **Rivian R1S Quad-Motor Max Pack** — EPA published no Quad entries for MY2025 at all.
- **Volvo EX60 P6** — deliberate; cites Volvo because EPA published only the 22-inch car.

Four need a **decision rather than a lookup**, and should not be assigned mechanically:

- **Cadillac Optiq** (2) — we hold MY2025 at 302mi; EPA lists the Optiq only under MY2026, AWD at
  303mi. Same manufacturer-vs-EPA year divergence as the Lexus ES, plus a 1-mile range gap that
  needs explaining before linking.
- **Rivian R1S Dual-Motor Large Pack** and **R1T Adventure Dual-Motor Large Pack** — both record
  329mi with wheels [20, 22], but EPA splits by wheel: 300mi on 20in and 329mi on 22in. Our figure
  is the 22-inch one while the record claims both sizes. The same wheel-specificity problem the
  EX60 P6 had, and it wants the same treatment.
- **Rivian R2 Premium AWD** — worth a proper look. EPA's only 2027 R2 entries are **Performance**
  AWD (307mi on 20in AT, 330mi on 21in). Our record is *Premium* AWD carrying 330mi, which EPA
  attributes to the Performance on 21-inch wheels. That is either a missing EPA entry or trim
  drift in our data, and it should be resolved before an id is attached.

## Heat pump + top speed backfill — queued 2026-08-28

83 records need one or both: **heat pump** is null on 56, **top speed** on 38, overlapping on 11.
Paired because [evspecifications.com](https://www.evspecifications.com/en/brands) carries both on
one page, so most records cost a single visit.

### The rule that matters: on this source, presence is trustworthy and absence is not

Its "Thermal Management" row says "Liquid-based coolant circulation / Heat pump" on the 2026 BMW
i4 and the 2026 iX, but only "Liquid-based coolant circulation" on the 2024 i5 — and the i5 does
have a heat pump. The field is populated inconsistently, and older entries look thinner.

So: **a positive mention writes ; silence writes nothing.** Never record  because the
page didn't say "heat pump" — that would manufacture ~50 wrong booleans, which is far worse than
leaving them null. A  needs a source that explicitly says the trim lacks one.

That distinction matters more here than for most fields, because **heat pump is genuinely
trim-dependent**. The ten  values already in the dataset are all base trims — Q4 e-tron,
Ioniq 5 SE Standard Range, EV6 Light, Solterra, bZ, ID.4 Standard, Uncharted — while the same
nameplate's upper trims are . Getting the trim wrong flips the value.

Top speed has no such problem: it is a clean, single, well-populated row.

### Extraction

    Top speed:  /Top speed:\s*([0-9.]+)\s*mph/          on the summary line
    Heat pump:  "Thermal Management" section, look for /heat pump/i

Model pages are opaque hashes (`/en/model/d47a45e`), so each brand's index page
(`/en/brand/{hash}`, all 48 linked from `/en/brands`) has to be read first to map model names to
URLs. Read them through the browser rather than one fetch per page — several navigations batch
into a single round trip.

### Batch A — Mercedes-Benz (8 records) — DONE, 8/8
- [x] 2025 Mercedes-Benz EQB — 250+ · **99 mph** (matches its EQB 350 sibling; MBUSA/Edmunds)
- [x] 2025 Mercedes-Benz EQE SUV — 350+ · **130 mph**
- [x] 2025 Mercedes-Benz EQE Sedan — 350+ · **130 mph**
- [x] 2025 Mercedes-Benz EQE Sedan — 500 4MATIC · **130 mph**
- [x] 2025 Mercedes-Benz EQS SUV — 450+ · **130 mph**
- [x] 2025 Mercedes-Benz EQS Sedan — 450+ · **130 mph**
- [x] 2025 Mercedes-Benz EQS Sedan — 580 4MATIC · **130 mph**
- [x] 2026 Mercedes-Benz G-Class — G 580 w/EQ Technology · **heat pump true** (MBUSA: standard,
      scavenges waste heat from motors and battery)

Every non-AMG EQE and EQS is electronically limited to the same 210 km/h, which the four sedan
pages on evspecifications render as 130.5 mph. Recorded as **130** to match the US figure and the
EQE SUV 500, EQS SUV 580 and CLA records already in the dataset — the file stores integers.

evspecifications' Mercedes catalogue is thin and EU-only: no EQE SUV, EQS SUV, G-Class or EQB
250+. Those four came from manufacturer and US press sources instead.

### Batch B — Cadillac, Chevrolet (12 records) — 6/12
- [x] *(Closed 2026-12-30: top speed stays off the site, so no longer researched)* 2026 Cadillac Escalade IQ — Luxury AWD · _top speed_ — **not published**
- [x] *(Closed 2026-12-30: top speed stays off the site, so no longer researched)* 2026 Cadillac Escalade IQ — Premium Sport AWD · _top speed_ — **not published**
- [x] 2025 Cadillac Lyriq — Luxury RWD · **118 mph**
- [x] 2025 Cadillac Lyriq — Sport AWD · **130 mph**
- [x] 2025 Cadillac Optiq — Luxury AWD · **heat pump true**
- [x] 2025 Cadillac Optiq — Sport AWD · **heat pump true**
- [x] *(Closed 2026-12-30: top speed stays off the site, so no longer researched)* 2026 Chevrolet Blazer EV — LT FWD · _top speed_ — **not published**
- [x] *(Closed 2026-12-30: top speed stays off the site, so no longer researched)* 2026 Chevrolet Blazer EV — LT AWD · _top speed_ — **not published**
- [x] *(Closed 2026-12-30: top speed stays off the site, so no longer researched)* 2026 Chevrolet Equinox EV — LT FWD · _top speed_ — **not published**
- [x] *(Closed 2026-12-30: top speed stays off the site, so no longer researched)* 2026 Chevrolet Equinox EV — RS AWD · _top speed_ — **not published**
- [x] 2026 Chevrolet Silverado EV — WT (Standard Range) · **heat pump true**
- [x] 2026 Chevrolet Silverado EV — RST (Max Range) · **heat pump true**

The Lyriq splits by drivetrain — **118 mph RWD against 130 mph AWD** — which is why the two
records were looked up separately rather than one figure copied across. Confirmed against a US
source as well as evspecifications.

All four heat pumps are `true` for the same reason: **GM's Ultium Energy Recovery system, a
patented heat pump, is standard across the platform**, which covers the Optiq and both Silverado
EVs. That is a platform fact rather than a per-trim one, so it is safe to apply across GM Ultium
records — but it was confirmed per model, and it should not be extended to the Hummer without
checking, since the Hummer was the first Ultium vehicle and may predate the system.

**GM does not publish top speed.** Neither evspecifications, Edmunds, KBB nor Chevrolet's own
pages carry it for the Blazer EV, Equinox EV or Escalade IQ. The figures that circulate come from
simulation sites, not the manufacturer, so those six stay null.

### Batch C — Audi, GMC (9 records) — 8/9
- [x] 2025 Audi Q8 e-tron — Premium quattro · **heat pump true**
- [x] 2025 Audi e-tron GT — S e-tron GT Premium Plus quattro · **heat pump true**
- [x] 2025 Audi e-tron GT — RS e-tron GT performance · **heat pump true**
- [x] 2027 Audi A6 e-tron — Premium · **130 mph**
- [x] 2027 Audi A6 e-tron — Premium Plus quattro · **130 mph**
- [x] 2025 GMC Hummer EV Pickup — 3X · **heat pump true**
- [x] 2026 GMC Sierra EV — Elevation (Standard Range) · **heat pump true**
- [x] 2026 GMC Sierra EV — Denali (Extended Range) · **heat pump true**
- [~] 2025 GMC Hummer EV SUV — 3X · **heat pump true**, top speed **not published**

evspecifications was no help for Audi either — its catalogue stops at the Q4 e-tron and the old
e-tron, with no Q8 e-tron, e-tron GT or A6 e-tron. All five Audi values came from Audi instead:
the technology portal states the e-tron GT's heat pump is standard equipment, and Audi USA lists
the Q8 e-tron's climate control as including one.

The A6's two top speeds were looked up separately rather than shared, since the records are
different drivetrains — both land on the same 130 mph electronic cap, but that is now a checked
fact rather than an assumption.

**The Hummer question resolved on a platform fact.** GM's Ultium Energy Recovery system — a
patented heat pump — launched *with* the Hummer EV, so the earlier caution about it predating the
system was unfounded. All four GMC heat pumps are `true`. GM still publishes no top speed, so the
Hummer SUV's stays null.

### Batch D — Genesis, Hyundai, Kia (10 records) — 8/10
- [x] 2025 Genesis Electrified G80 — Advanced AWD · **heat pump true**
- [x] 2025 Genesis Electrified GV70 — Advanced AWD · **heat pump true**
- [x] 2025 Genesis GV60 — Standard RWD · **heat pump true**
- [x] 2025 Genesis GV60 — Performance AWD · **heat pump true**
- [x] 2026 Hyundai Ioniq 9 — Calligraphy AWD · **heat pump true**
- [~] 2026 Hyundai Ioniq 9 — S RWD · **heat pump true**, top speed not published
- [x] *(Closed 2026-12-30: moved to "Open now")* 2025 Hyundai Kona Electric — SE FWD · _heat pump_ — **left null on purpose, see below**
- [x] *(Closed 2026-12-30: moved to "Open now")* 2025 Hyundai Kona Electric — Limited FWD · _heat pump_ — **left null on purpose**
- [x] 2025 Kia Niro EV — Wind FWD · **heat pump false**
- [x] 2025 Kia Niro EV — Wave FWD · **heat pump false**

Genesis fits a heat pump across the line — the 2025 GV60 features-and-specs sheet lists it on the
base Standard trim, so it holds for the trims above it. The Ioniq 9's own Hyundai USA S-trim page
lists an HVAC heat pump, and standard on the base trim carries upward.

The **Niro EV is the batch's `false`**, and a sourced one: Kia's own trim comparison shows the
heat pump arriving only via an option package on Wind and via the Preserve package on Wave, so
neither trim has one as standard.

**The Kona Electric is deliberately still null.** The "standard on all Kona Electric" claim traces
to a UK review, and Hyundai's own US trim comparison does not list the feature at all — its
rendered page and full HTML contain no "heat pump" string. Writing `true` from a UK source would
be the same mistake as writing `false` from silence. Hyundai is precisely the make where this
matters: the Ioniq 5 SE Standard Range in this dataset is `false` while the Limited is `true`.

### Batch E — Lexus, Toyota, Subaru (11 records)
- [x] *(Closed 2026-12-30: moved to "Open now")* 2027 Lexus ES — 350e FWD · _heat pump + top speed_
- [x] *(Closed 2026-12-30: moved to "Open now")* 2027 Lexus ES — 500e AWD · _heat pump + top speed_
- [x] *(Closed 2026-12-30: moved to "Open now")* Lexus RZ (2027) · _heat pump_ (top speed filled 2026-12-28: 99 mph for the 350e, 112 for the rest)
- [x] *(Closed 2026-12-30: top speed stays off the site, so no longer researched)* 2026 Toyota bZ — XLE FWD · _top speed_
- [x] *(Closed 2026-12-30: top speed stays off the site, so no longer researched)* 2026 Toyota bZ — Limited AWD · _top speed_
- [x] *(Closed 2026-12-30: heat pump filled; top speed no longer researched)* 2026 Toyota bZ Woodland — Woodland · _heat pump + top speed_
- [x] *(Closed 2026-12-30: heat pump filled; top speed no longer researched)* 2026 Toyota bZ Woodland — Woodland Premium · _heat pump + top speed_
- [x] *(Closed 2026-12-30: top speed stays off the site, so no longer researched)* 2025 Subaru Solterra — Premium AWD · _top speed_
- [x] *(Closed 2026-12-30: top speed stays off the site, so no longer researched)* 2025 Subaru Solterra — Touring AWD · _top speed_
- [x] *(Closed 2026-12-30: top speed stays off the site, so no longer researched)* 2026 Subaru Uncharted — Premium · _top speed_

### Batch F — Nissan, Ford, Honda, Dodge (11 records) — 4/11
- [x] 2025 Ford F-150 Lightning — Flash · **heat pump true**
- [x] 2025 Ford F-150 Lightning — Platinum · **heat pump true**
- [x] 2025 Honda Prologue — EX FWD · **heat pump true**
- [x] 2025 Honda Prologue — Elite AWD · **heat pump true**
- [x] Ford E-Transit — Cargo Van Low Roof RWD · **heat pump true** (Ford Pro, 2027)
- [x] *(Closed 2026-12-30: car retired)* 2025 Nissan Ariya — Engage FWD · _heat pump + top speed_
- [x] *(Closed 2026-12-30: car retired)* 2025 Nissan Ariya — Platinum+ e-4ORCE AWD · _heat pump + top speed_
- [x] *(Closed 2026-12-30: filled)* 2026 Nissan Leaf — S+ FWD · _heat pump_
- [x] *(Closed 2026-12-30: filled)* 2026 Nissan Leaf — SV+ FWD · _heat pump_
- [x] *(Closed 2026-12-30: filled)* 2025 Dodge Charger Daytona — Scat Pack AWD · _heat pump_
- [x] *(Closed 2026-12-30: filled)* 2025 Dodge Charger Daytona — R/T AWD · _heat pump_

Ford's own support page states the Vapor Injection Heat Pump is standard on every 2024-and-newer
F-150 Lightning trim. The Prologue is GM Ultium underneath, so it inherits the same Ultium Energy
Recovery heat pump as the Silverado and Sierra — a platform fact, corroborated independently.

### Batch G — Rivian, Tesla, Porsche, Volvo, Volkswagen, BMW, Fiat, MINI, Lucid (15) — 6/15
- [x] 2025 Volkswagen ID. Buzz — Pro S · **heat pump true**
- [x] 2025 Volkswagen ID. Buzz — Pro S Plus 4MOTION · **heat pump true**
- [x] 2026 Porsche Cayenne Electric — Base · **heat pump true**
- [x] 2026 Porsche Cayenne Electric — Turbo · **heat pump true**
- [x] 2025 MINI Countryman Electric — SE ALL4 · **heat pump true**
- [x] 2027 BMW iX3 — 50 xDrive · **130 mph**
- [x] *(Closed 2026-12-30: car retired)* 2025 Volvo EX30 — Single Motor Extended Range · _heat pump_ — wording is "available on", not
      "standard"; Volvo's own support article 403s the fetcher
- [x] *(Closed 2026-12-30: car retired)* 2025 Volvo EX30 — Twin Motor Performance · _heat pump_ — same
- [x] *(Closed 2026-12-30: filled)* 2025 Fiat 500e — (500e)RED · _heat pump_ — **sources contradict each other**, see below
- [x] *(Closed 2026-12-30: car retired)* 2026 Tesla Model S — AWD · _top speed_ — **sources contradict each other**
- [x] *(Closed 2026-12-30: car retired)* 2026 Tesla Model S — Plaid AWD · _top speed_ — **sources contradict each other**
- [x] *(Closed 2026-12-30: top speed stays off the site, so no longer researched)* 2027 Lucid Gravity — Touring AWD · _top speed_ — Lucid's own Touring spec sheet would settle
      it but the attachment returns only navigation; do **not** copy the Grand Touring's 155 mph
- [x] *(Closed 2026-12-30: top speed stays off the site, so no longer researched)* 2025 Rivian R1T — Adventure Dual-Motor AWD (Large Pack) · _top speed_
- [x] *(Closed 2026-12-30: heat pump filled; top speed no longer researched)* 2027 Rivian R2 — Premium AWD · _heat pump + top speed_
- [x] *(Closed 2026-12-30: filled)* 2027 Rivian R2 — Performance AWD · _heat pump_

VW states plainly that a heat pump is standard on all US ID. Buzz models. Porsche's own
high-voltage press kit for the Cayenne Electric describes an integrated heat pump as part of the
architecture, consistent with the Taycan and Macan records already `true` here.

**Three left null because sources actively disagree, not because none were found:**

- **Fiat 500e** — one source attributes to Stellantis that the 500e heats the cabin with an HV air
  PTC element rather than a heat pump; another says it has one. An explicit negative would be
  recordable, but not while a positive claim sits beside it.
- **Tesla Model S** — the 2026 Plaid's limit is variously reported as 149 mph, 163 mph on 21-inch
  wheels, and 200 mph with a paid upgrade, and one summary gave 130 mph for the non-Plaid AWD
  while asserting 200 for the Plaid in the same breath. Tesla's own page is the only thing that
  will settle this.
- **Volvo EX30** — every source says the heat pump is "available on" the Single Motor Extended
  Range and Twin Motor Performance, which is exactly the standard-or-optional ambiguity that makes
  the difference between `true` and `false`.

### Batch H — Acura, Jeep, VinFast (7 records) — 2/7 — **not listed on evspecifications**
- [x] 2024 Acura ZDX — A-Spec RWD · **heat pump true**
- [x] 2024 Acura ZDX — Type S AWD · **heat pump true**
- [x] *(Closed 2026-12-30: tracked in "Jeep Recon recheck")* 2026 Jeep Recon — Moab 4WD · _heat pump_
- [x] 2025 Jeep Wagoneer S — Launch Edition AWD · **heat pump true**
- [x] *(Closed 2026-12-30: filled)* 2025 VinFast VF8 — Eco AWD · _heat pump_
- [x] *(Closed 2026-12-30: filled)* 2025 VinFast VF8 — Plus AWD · _heat pump_
- [x] *(Closed 2026-12-30: tracked in "VinFast VF8 and VF9")* 2025 VinFast VF9 — Plus AWD · _heat pump_

The ZDX is GM Ultium under Acura badging, so it takes the same platform heat pump as the Prologue.

## Progress: 55 of 83 filled. heat pump 56 -> 11 null, top speed 38 -> 17 null.

Batches A-D done or near-done, G part-done; **E is untouched, F, G and H are partial.**

What the batches so far established, worth carrying into the rest:

- **evspecifications is far thinner than its BMW pages suggested.** It has no EQE SUV, EQS SUV,
  G-Class, EQB 250+, Q8 e-tron, e-tron GT or A6 e-tron, and its GM pages carry neither a top speed
  nor a heat pump mention. Most values so far came from manufacturers instead. Check the brand
  index first rather than assuming coverage.
- **Platform facts close whole makes at once.** GM's Ultium Energy Recovery heat pump is standard
  across the platform and it launched *with* the Hummer EV, which settled ten records — Optiq,
  both Silverados, both Sierras, both Hummers, both Prologues and both ZDXs — from one sourced
  fact rather than ten lookups.
- **GM and Rivian do not publish top speed**, and neither do Hyundai or Subaru so far. The figures
  circulating for those come from simulation sites, not manufacturers.
- **Top speed can split by drivetrain within a model.** The Lyriq is 118 mph RWD against 130 mph
  AWD. Look each record up rather than sharing a figure across trims.

## Full-file sanity sweep (2026-08-28) — 26 things to double-check

Ran a broad scan for the failure modes that don't show up as missing data: inverted orderings
within a model, structurally impossible values, unit-conversion tells, cross-model copy-paste, and
internal contradictions. Most of what it surfaced was benign and is explained below so nobody
re-investigates it. Four classes are real and are now **live flags in `npm run audit`** — that
command no longer reports "No flags", deliberately, because these are genuinely unresolved.

### 1. Tow capacity looks European on 20 records — the biggest finding

This dataset is US-market, and US sources quote round pounds: 3,500 / 2,200 / 8,500 / 12,500. But
twenty records carry values that are round in **kilograms** and not in pounds — 3,527 lb is exactly
1,600 kg, 2,205 lb is 1,000 kg, 7,716 lb is 3,500 kg. Those numbers came off European spec sheets.

Two cases prove it rather than merely suggest it, because the same nameplate carries both
conventions:

- **Tesla Model Y** — Standard RWD 3,500 lb, Premium AWD 3,500 lb, **L 3,527 lb**. Tesla's US
  figure is 3,500. The L is the odd one out within its own model.
- **Volvo EX30** — Single Motor Extended Range 2,000 lb, **Twin Motor Performance 3,527 lb**. Two
  conventions in one model, and a Twin Motor rated to tow 76% more than the Single Motor is
  independently odd.

**Why this matters more than tidiness:** the European car is frequently rated to tow when the US
car is not rated at all. A converted figure can therefore be not just imprecise but wrong in kind —
advertising a tow rating the US buyer does not have. Each of the twenty needs checking against a US
rating, and some may belong at `0` (this dataset's existing encoding for "not rated to tow",
used on 34 records) rather than a number.

Affected: BMW i4 x2, i5 x2 · Kia Niro EV x2 · MINI Countryman SE · Porsche Macan x2, Cayenne
Electric x2 · Tesla Model 3 x2, Model Y L · VinFast VF8 x2, VF9 · Volvo EC40 x2, EX30 Twin Motor.

Note the Tesla Model 3 nuance: Tesla USA does now publish a **2,200 lb** rating, so our 2,205 is
the right car with the wrong provenance — nearly right, but sourced from the metric figure.

### 2. Two top speeds where the lower-powered trim is faster

- **Dodge Charger Daytona** — R/T 496 hp does 137 mph, beating the Scat Pack's 670 hp at 134 mph.
- **Tesla Model Y** — Premium AWD 346 hp does 133 mph, beating the L's 444 hp at 125 mph.

Both are *possible* — a heavier three-row body or a tyre rating can lower the limiter on the more
powerful car — but both are the classic shape of a figure taken from the wrong trim.

### 3. Kia Niro EV top speed is 103.8 mph

Every other top speed in the file is a whole number. 103.8 is 167 km/h unrounded — a conversion
that escaped the house convention. Both Niro trims carry it. Round it, or replace it with Kia's
US figure.

### 4. Lucid Gravity Touring tows 5,999 lb (fixed 2026-12-28: Lucid says 3,500)

Its Grand Touring sibling is 6,000. A one-pound difference is not a real specification.

### Checked and benign — recorded so it isn't re-investigated

- **26 sibling pairs share a top speed despite different power.** This is the expected pattern, not
  drift: manufacturers cap a whole line at one electronic limit. Volvo is 112 mph across EX30/EC40/
  EX60/EX90, Mercedes 130 across EQE/EQS/CLA, Hyundai 115 across Ioniq 5/6, VW 99. Deliberately
  **not** made an audit check — it would fire 26 times and mean nothing.
- **Rivian R1S and R1T share 329 mi / 109.4 kWh / 533 hp / 4.5 s.** Looks like cross-model
  copy-paste; it isn't. EPA's own listings give both the 22-inch Dual Large at 329 mi.
- **Tesla Model Y L: 79 kWh / 325 mi against Premium AWD's 78.4 kWh / 327 mi.** Bigger battery,
  less range — but the L is the longer, heavier three-row body, so this is real.
- **Mustang Mach-E GT at 5.2 in** ground clearance for an SUV — the GT is lowered.
- **Efficiency outliers** all explicable: Hummer 1.52 mi/kWh (heavy), E-Transit 1.77 (van), Lucid
  Air Pure 5.00 (efficient), Tesla Standard 5.35 (LFP, already confirmed against two EPA stickers).
- **Kia EV9 Light RWD 235 kW vs Wind AWD 210 kW** — the cheaper trim charging faster looks wrong,
  but the Light uses the smaller 76.1 kWh pack with a different charge curve. Worth a glance if
  anyone is in that record anyway; not flagged.
- **Ford E-Transit max cargo 277.7 cu ft** — high, but it is a cargo van.

### Settled: `towCapacityLbs: 0` is correct, and now documented

Raised as an inconsistency — `towCapacityLbs` uses `0` on 34 records and never `"N/A"`, while
`groundClearanceIn` uses `"N/A"` for what looked like the analogous case. It isn't analogous, and
`0` is right: the Mustang Mach-E is **literally rated to tow 0 lb**. That is a published
manufacturer figure, so it is data. Ground clearance on an air-suspension car is the genuinely
different case — no single number was ever quoted.

The test is now written into `data/SCHEMA.md`: **was a number ever quoted, not whether the number
is large.** Keeping the zero also keeps the field numeric for the filter slider.

## Tow-rating batch (2026-08-28) — DONE: 11 corrected, 9 false positives, 0 open

Working the 20 metric-looking tow ratings in batches of under five.

### Corrected from US sources (6)

    Model Y L        3527 -> 3500   Tesla rates 3,500lb across every 2026 trim
    Model 3 x2       2205 -> 2200   Tesla USA publishes 2,200lb; 2,205 was 1,000kg
    EX30 Twin Motor  3527 -> 2000   Volvo USA gives 2,000lb for both EX30 drivelines
    EC40 x2          3307/3968 -> 2000   Volvo rates the C40 Recharge/EC40 at 2,000lb model-wide

Both in-model contradictions resolved in the direction the sweep predicted: the Model Y L and the
EX30 Twin Motor were each carrying a European figure while their own siblings carried the US one.
Confirming the heuristic from the other side, 3,500lb is 1,588kg and 2,000lb is 907kg — neither
round in metric, which is what a natively-US figure looks like.

### False positives — the heuristic's real limitation (4)

**Porsche publishes the metric-derived number as its US spec.** porsche.com/usa quotes **7,716 lbs**
for the Cayenne Electric and **4,409 lbs** for the Macan Electric. Both are exactly round in
kilograms, and both are correct. Cleared in `scripts/audit-cleared.json` with that reasoning.

So the rule is not "round in kg means wrong". It is **"round in kg means check"** — and the check is
whether the *US manufacturer* publishes that number, not whether the number looks metric. Worth
remembering before assuming the remaining ten are errors.

(Noted while there: Porsche raised the Macan 4, 4S and Turbo to 5,500 lbs for MY2026. Our records
are MY2025 and correct at 4,409, but that value must not be carried forward if they move to 2026.)

### Closed — all 20 resolved

**Corrected (11):** the 6 above, plus BMW i4 x2 / i5 x2 and Kia Niro EV x2 to `0`, and the Tesla
Model Y Premium AWD's top speed.

BMW offers no factory tow package on the i4 or i5 in North America and publishes no US rating;
Kia publishes none for the Niro EV and its US owner documentation does not approve towing. Per the
decision recorded in `data/SCHEMA.md`, those become `0` — no published rating means no towing,
which is very likely right and more useful to someone filtering for a car that *can* tow than an
empty cell. Each record's notes say the zero is an inference and names the European figure it
replaced.

The i4 eDrive40 had already been contradicting itself: its notes said "no factory tow rating is
published for the US" while the record carried 3,527 lb. Someone had found this before; only the
number had not caught up.

**Cleared as false positives (9):** Porsche Cayenne Electric x2 (7,716 lb) and Macan x2 (4,409),
MINI Countryman SE (2,645), VinFast VF8 x2 and VF9 (3,968), and the Dodge Charger Daytona top-speed
inversion.

### What the batch taught, which is the part worth keeping

**Nine of twenty were false positives.** Porsche, MINI and VinFast all publish the metric-derived
number as their own US spec — MINI USA's page says "up to 2,645 pounds with the available
factory-installed trailer hitch" in its own words and its FAQ structured data. So the check does
not mean "this number is wrong". It means **"verify this number against the US manufacturer"**, and
roughly half the time the manufacturer is the source of the metric-looking figure.

**The in-model contradictions were the reliable signal**, not the metric shape on its own. Every
case where one nameplate carried two conventions turned out to be a genuine error: the Model Y L
against its siblings' 3,500 lb, the EX30 Twin Motor against the Single Motor's 2,000 lb, and the
Model Y Premium AWD's 133 mph against 125 mph on both its siblings.

**One diagnosis flipped on inspection.** The Model Y top-speed flag read as "the L is too slow";
the L was right at 125 mph and the *Premium AWD's* 133 mph was the error — a figure matching no
Model Y variant. Worth remembering that a flag names a pair, not a culprit.

**The Dodge inversion was real.** Dodge's own spec sheet lists R/T 137 mph against Scat Pack
134 mph, alongside 0-60 of 4.7s and 3.3s. The more powerful car is limited slightly lower.

`npm run audit` is back to **No flags**.

## New field: `charging.superchargerAccess` (2026-08-28)

**Why it exists.** `nacsAdapter.available` and `portType` describe how a car *plugs in*; they do
not say whether it is *allowed on the network*. Those are granted by different mechanisms — an
automaker signs an agreement with Tesla and ships app/billing integration, whereas a connector or
an adapter is just a part. The field answers the question buyers actually mean: can this car
charge at a Supercharger?

**It deliberately cuts across both routes**, so one filter shows every Supercharger-capable car,
whether it gets there natively or with an adapter. `portType` and `nacsAdapter` remain separate
filters for anyone who cares which. Populated on all 149: **144 true, 5 false**.

**The five that cannot:**

- **VinFast VF8 x2, VF9** — no manufacturer-approved adapter and no agreement.
- **Audi Q4 e-tron x2** — Audi states outright that the Q4 "is not currently able to utilize the
  Audi NACS DC Charging Adapter or the Tesla NACS Partner Supercharger network", while every other
  Audi e-tron can. The reason is worth recording: the Q4 is essentially a rebadged VW ID.4 on a
  400V architecture, and it was left out when the rest of the Audi line was enabled.

**They are collinear today, and that is fine.** No car in the set has an approved adapter or a
native port yet lacks access, so the new column agrees with `nacsAdapter.available` everywhere.
That is not an argument against the field — the two demonstrably diverge *in time*. Stellantis
signed its NACS agreement and had approved-adapter plans long before access actually went live for
Jeep, Dodge, Fiat and Ram in **March 2026**. During that window our data said `adapter=true` for
cars that could not in fact charge at a Supercharger. The next brand rollout will do the same.

**This field goes stale**, unlike ground clearance. Brands get switched on; models get added or
excluded. It needs periodic re-checking, and `SCHEMA.md` says so.

**Checked while populating**, so it isn't re-researched:

- **Volkswagen has access** (from 18 Nov 2025, adapter standard on MY2026 cars). An Audi source
  said "Volkswagen is not Tesla's NACS partner yet", which was true when written and is not now —
  a good reminder that sources on this topic date fast.
- **Stellantis is live** as of March 2026, and the eligible list explicitly covers the Charger
  Daytona, Wagoneer S, Fiat 500e and the 2026 Recon — every Stellantis record here.
- **Subaru Solterra has access** through the SubaruConnect app; the certified adapter's price is
  still unpublished, which is why `costUsd` stays null and is correct.
- **Our Nissan Leaf records are the 2026 NACS-native car**, not the old CHAdeMO Leaf that cannot
  use Superchargers at all.
- VW's own wording independently confirms the DC scoping done earlier: "NACS DC adapters are only
  for use with compatible DC fast chargers. They are not designed for use with Level 1 or Level 2
  AC charging equipment."

## Repurposed the NACS hub to Supercharger access (2026-08-28)

`/non-tesla-evs-with-nacs-port/` answered *how a car plugs in*. It now answers what buyers
actually ask — **can it charge at a Supercharger?** — which only became expressible once
`charging.superchargerAccess` existed. The page used to end by disclaiming the very thing it was
being read for ("whether a vehicle can use every Supercharger stall also depends on network
access agreements"); it now states it.

    slug   non-tesla-evs-with-nacs-port  ->  non-tesla-evs-with-supercharger-access
    match  chargePort === "NACS"         ->  superchargerAccess === true
    count  51 cars                       ->  133 cars

**The old URL still works.** GitHub Pages has no server-side redirects, and this was the most
citable page on the site, so `prerender.mjs` now emits a stub at any renamed hub's old path: a
`<link rel="canonical">` at the new URL (which is what actually tells a crawler the page moved and
carries its authority across), plus a meta refresh and a visible link for a human who lands there.
The stub is deliberately kept **out of `sitemap.xml`** and marked `noindex, follow` — it is a
signpost, not a page. `RENAMED_HUBS` in `prerender.mjs` is the table; **keep entries forever**, since
a 404 is worse than a stub.

**The list is now near-total on purpose — 133 of 138 — and that is the answer.** Almost every
non-Tesla EV can Supercharge in 2026, so the interesting content moved into the intro: the
native-vs-adapter split (51 native, 82 by adapter, 21 of those free) and, more usefully, the five
that still cannot — Audi Q4 e-tron and the three VinFasts, named in the page text.

Verified: the new hub renders with 133 cars, the old path redirects to it, the sitemap carries the
new slug and not the old, and hub backlinks on car pages follow the field — an Ioniq 5 carries the
link, while the Q4 e-tron (no access) and any Tesla correctly do not.

## Mobile: category pills were eating the fold (2026-08-28)

On a 375px phone the ten category chips wrapped to roughly **340px of vertical space — taller than
the first car card** — so the list a visitor came for started below the fold. Two changes:

**Shorter chip labels.** Hubs gained an optional `pill` property used only by the homepage nav;
the full `h1` stays the page's heading, its `<title>`, and now the anchor's `title` attribute, so
hover and assistive tech still get the descriptive name. "Non-Tesla EVs that can charge at a Tesla
Supercharger" becomes "Supercharger access". This helped desktop too — three sprawling rows down
to two tidy ones.

**One swipeable row on mobile**, the native chip idiom on both platforms, with a masked right edge
so it reads as scrollable rather than clipped. 340px -> 29px. Every link stays in the DOM and
rendered, so nothing is lost for crawlers or for the internal linking these pills exist to provide.
Scoped to `#hubLinks` deliberately: the make and body navs share `.hub-links` but sit *below* the
grid, where wrapping is fine and 34 chips in one scroller would not be.

### The part that nearly shipped broken: the cache-bust cascade

Assets are versioned by hand in query strings (`app.js?v=56`), and **bumping a module means
bumping everything that imports it** — otherwise a returning visitor keeps the cached parent, which
keeps importing the old child URL. Today's edits touched `fields.js`, `hubs.js` and `styles.css`,
so the full cascade was:

    fields.js  14 -> 15   (app.js, filters.js, render.js, similar.js)
               12 -> 15   (hubs.js — see below)
    filters.js 11 -> 12   render.js 30 -> 31   hubs.js 5 -> 6
    app.js     56 -> 57   styles.css 37 -> 38

This was not cosmetic. `hubs.js` calls `val("superchargerAccess", c)`, which resolves through
`fieldByKey` in `fields.js`; a client holding a pre-change `fields.js` would have got `undefined`
and the repurposed Supercharger hub would have matched nothing.

**Fixed a latent smell while there:** `hubs.js` pinned `fields.js?v=12` while everything else used
`v=14`, so the browser held **two separate module instances of the same file**. Now unified at 15.

Worth automating eventually — a content hash would remove the whole class of error. Noted, not done.

(Unrelated and pre-existing: `/favicon.ico` 404s because the site uses an inline SVG favicon. Harmless.)

## Bug: the logo rewrote the URL without going home (2026-08-28)

Clicking the brand logo while inside a hub set the URL to `/` but left the page scoped to the
category — the one state where the URL actively lies about what you are looking at.

**First attempt was wrong, and worth recording as a lesson.** The logo was a `<button>` running
JS, so I made the handler reproduce a homepage: null the hub, recompute the slider domains against
the full dataset, reset filter state, clear the search, remove the hub `<h1>`, swap the intro
paragraph back to the homepage copy and promote it to an `<h1>`. That is ~60 lines whose entire job
was to re-derive, by hand, the page that the server already renders at `/`.

It also did not work. I shipped it twice — first missing the hub state, then missing the summary
paragraph — with a third gap (the "Browse:" pill row never came back) still outstanding when the
user asked the obvious question: **the "All N models" link is just `<a href="/">` and it works, so
why is the logo a button?**

**No good reason.** The logo is now `<a class="brand" href="/">` and all ~60 lines are deleted.
The browser does the reset by navigating, which is correct by construction — there is no list of
state to keep in sync, so there is nothing to forget. The pill row came back for free, which is
precisely the point: the bug class was "hand-mirroring server-rendered state", and it is now gone
rather than patched a third time.

The codebase already had the answer: `docShell()` renders the same brand as `<a class="brand"
href="...">` on the `/data/` and `/terms/` pages. Only the app shell used a button.

Free with the change: middle-click and cmd-click open the homepage in a new tab, right-click offers
"Copy link address", and every page gains a real internal link home rather than a scripted one.

**Trade-off accepted:** clicking the logo is now a full page load, so `state.compareSet` is lost —
the earlier JS version deliberately preserved it. That matches what the "All N models" link has
always done, the compare bar has its own Clear, and comparisons are shareable by URL. Simplicity
and correctness beat preserving in-memory state on a "take me home" click.

`.brand` needed one CSS line (`text-decoration: none`); it already reset button chrome.

Verified: from `/electric-suvs-with-three-rows/` one click gives `/` with 149 cards, no hub title,
the homepage intro back as the page's single `<h1>`, all 10 category pills, no scope chip, correct
title, no console errors. Also verified the escape-hatch case the button existed for — an app
loaded on an unresolvable car slug — still gets you out.

## Small SUVs get their own silhouette (2026-08-28)

The "Crossover" body silhouette was drawn during the icon work and then orphaned when the
Crossover body style was retired on 2026-08-28 — a good drawing with nothing to point at. It is
now the icon for EPA's **Small SUV** class, which is what it actually depicts.

Worth doing because `bodyStyle: "SUV"` is a very wide bucket — 99 of 149 records — spanning a
Volvo EX30 to an Escalade IQ under one shape. Splitting on `epaSizeClass` distinguishes **47 cars,
a third of the grid**, rather than being a rare special case.

    #body-SUV        52  (37 Standard SUV, 10 unclassed, 2 Midsize Wagon, 3 Special Purpose)
    #body-SUV-Small  47

Implementation notes:

- The symbol was recovered from `dad7d73~1` and re-added as **`body-SUV-Small`**, not
  `body-Crossover`. Reviving the retired name would have quietly reintroduced the concept the
  dataset deliberately dropped; the id now describes what it is used for.
- `bodyIcon(style)` became **`bodyIcon(car)`** — the choice needs two fields, and passing the car
  avoids a two-argument call that would be easy to get backwards. Four callers in `render.js`.
- **Unclassed SUVs keep the generic shape.** 10 records have no `epaSizeClass` (no EPA id), and
  defaulting them to Small would assert something unknown. They read as plain SUVs, which is the
  honest default and matches how the rest of the dataset treats a missing value.

Verified in the browser: Cadillac shows the split correctly within one make — Escalade IQ and
Vistiq (Standard) on the generic shape, Lyriq (Small) on the new one — and the totals match the
data exactly.

Not touched, though it looks odd: EPA classes the **Optiq** as Standard SUV despite it being a
compact crossover. That is EPA's call and this dataset defers to it on purpose (see the Crossover
retirement) — overriding it by eye is exactly what `epaSizeClass` exists to avoid.

## Car detail modal: pin the car's identity while you scroll (2026-08-28)

Several screens of specs down, the "Similar vehicles" list compares each car to "this car" — with
no visible answer to which car that is. The modal's header now sticks to the top of the scrolling
body, so make, model, year, trim and price stay on screen the whole way down.

**Done without scroll-driven JS.** Rather than a header that collapses on scroll (an
IntersectionObserver, a sentinel, and a second condensed layout to maintain), the header was made
compact enough to pin as-is: trim and price now share one flex row instead of stacking, which
takes the pinned block to two lines / 85px — **12% of the modal on a phone**. Cheap enough to
leave visible always, so there is no state to manage.

### The CSS trap worth remembering

First attempt bled the header over `.modal-body`'s 28px padding with `margin: -28px -28px 14px`.
That put the header's *natural* position above the scrollport, so `position: sticky` engaged
immediately at rest — shifting it down 28px visually while layout kept it 28px higher, which slid
the summary paragraph's first line underneath it. It looked like a z-index or margin bug and was
neither.

Fix: `.modal-body` gives up its top padding and `.modal-head` supplies it instead, so the head's
natural position starts flush with the scrollport and sticky is a no-op until you actually scroll.

Also removed `.modal-summary`'s `margin-top: -8px`, which existed only to close the gap under the
old standalone `.modal-price` block — with price now inside the sticky head, it was pulling the
paragraph under it.

Verified at desktop and 375px, opened both by deep link and by clicking a grid card: header pinned
at the bottom of the scroll, 14px clear gap above the summary at rest, no console errors.

## Units were wrapping away from their numbers on mobile (2026-08-28)

The modal's spec grid stays two columns even on a phone, so cells get narrow enough that values
broke at their internal space: **"3,500" / "lb"** and **"7" / "in"** on separate lines, while the
label beside them still had room. A number and its unit are one token to a reader and should
break as one, or not at all.

Fixed in the formatters rather than the CSS: the ten unit-suffixed `format` functions in
`js/fields.js` now join with a **non-breaking space** (`\u00A0`) — mi, kWh, kW (x2), hp, lb, in,
cf (x3). The label wraps instead, which is the right thing to break: "Tow / Capacity" reads fine,
"3,500 / lb" does not.

**Deliberately not `white-space: nowrap` on `.modal-row .v`.** That would have fixed these cases
but also stopped genuinely multi-word values from wrapping — `epaSizeClass` alone has "Minicompact
Car", "Standard Pickup", "Special Purpose" — and an unwrappable long value in a narrow cell
overflows instead of wrapping. The nbsp is targeted at the actual problem and cannot overflow.

Applies everywhere `fmtVal` is used, so cards and the compare table get it too, not just the
modal. Verified in the rendered bytes (`3,500` + `C2 A0` + `lb`) and at 375px.

## Removed hand-maintained `?v=` cache-busting (2026-08-28)

Every `?v=` on css/js is gone — 15 references across five modules, `index.html` and two page
shells. The og-image one **stays**: that is a real content hash, and social scrapers cache far
more aggressively than browsers.

**Why, evidence first.** GitHub Pages serves these assets with `cache-control: max-age=600` and an
ETag (checked against the live site). So they expire on their own within ten minutes.

**And the protection was largely illusory.** A query string cannot pin old content on a static
host: `/js/fields.js?v=16` and `?v=17` both return whatever the file currently is. It only forces
a cache miss. A client with a stale cached `app.js` still requests `fields.js?v=16` and gets it
**from its own cache** — the old file. That is exactly the mismatch the versions were supposed to
prevent, and they did not prevent it.

**What they did reliably cause is the cascade.** The version lives inside the *importing* file, so
touching `fields.js` means bumping it in five importers, then bumping those importers in whatever
imports *them*, then `app.js` in two shells. Missing a link does not ship something stale, it
ships something **broken** — `hubs.js` calling `fieldByKey("superchargerAccess")` against a cached
older `fields.js` gets `undefined` and the Supercharger hub matches nothing. That nearly shipped
today, and the cascade cost something on four separate occasions in one session.

**Deploy frequency argues for removal, not against it.** More deploys means more chances to forget
a bump — a non-self-healing broken deploy — while the risk being mitigated (mixed modules for a
user active across a deploy) self-heals in ten minutes.

**If this ever needs to be strict**, the fix is an import map or hashed filenames, not query
strings. An import map is the better shape here: modules import unversioned specifiers and one
generated block in the HTML maps each to a hashed URL, so changing one file never changes another
— no cascade, and no transitive hashing needed. Naive per-file hashing does *not* remove the
cascade, it only automates it, because the importer embeds the dependency's URL.

Rationale is repeated as a comment next to the `<link>` in `index.html` and in `pageShell()`, since
the natural instinct on seeing an unversioned asset is to helpfully add a version back.
---

# TODO: Compare view — two cars fit the phone viewport exactly (2026-09-01)

**Symptom.** With two cars selected on a phone, the compare grid was slightly wider than the
viewport, so the container scrolled on *both* axes at once — a mostly-vertical drag drifted
sideways, and the horizontal scrollbar flickered in and out. Nothing was clipped badly enough to
look broken; it just felt loose. Wanted: two cars cleanly in view with no horizontal scroll at
all, and swipes that land on a column edge rather than anywhere in between.

**The actual cause, which was not what it looked like.** Measured columns were `[108, 150, 150]`
against a 331px scrollport. My first read was that 150px was a *min-content floor* — that under
`table-layout: auto` no `width` can push a column below its content's minimum, and the nowrap
"View details" button (84px min-content) was setting it. That was wrong, and shrinking the button
proved it: the columns stayed at 150px.

There was simply already a `min-width: 150px` on the car columns, in the existing mobile block at
the bottom of `styles.css` — from the earlier pass that first made this table usable on a phone.
I had written a *new* `@media (max-width: 640px)` block higher up in the file, so the older
880px block won on source order and silently reverted everything. The "mysterious floor" was my
own overridden CSS. Worth remembering: when a declaration appears to have no effect, check for a
later rule at equal specificity before theorizing about intrinsic sizing.

**Fix** — folded into the existing `@media (max-width: 880px)` block rather than adding a second
one:

- `.compare-table` gets `min-width: max(100%, calc(88px + var(--compare-cars, 2) * 118px))`.
  **Superseded — see the follow-up section below; the fixed 118px was wrong for 3+ cars.**
  One or two cars resolve to `100%`, so the table fits its container exactly and there is no
  horizontal scroll to fight; three or more deliberately exceed the viewport and swipe over.
- `--compare-cars` is set on the table element by `renderCompareTable` in `js/render.js`, since
  CSS cannot branch on how many columns exist.
- Label column down to 88px (`min-width: 0`, `max-width: none` to clear the old fixed 108px);
  car columns get `width: auto` with `min-width: 0` so fixed layout splits the remainder evenly.
- `.compare-col-title` and `.compare-col-view-btn` get `white-space: normal` so a long name like
  "Audi Q4 e-tron" wraps inside its column instead of demanding width.
- `.compare-scroll` gets `scroll-snap-type: x proximity` + `scroll-padding-left: 88px`, with
  `scroll-snap-align: start` on the car header cells. `proximity` not `mandatory`: this container
  scrolls vertically too, and a mandatory x-snap fights a mostly-vertical drag. The padding keeps
  a snapped column clear of the sticky label column instead of sliding under it.
- `js/app.js`: the desktop prev/next buttons now page by `compareColWidth()` (measured from a real
  header cell) instead of a hardcoded 280px.

**Verified** at 375×812: two cars give `scrollWidth === clientWidth` (331/331, columns
`[88, 122, 122]`), no horizontal overflow, and the scroll nav auto-hides. Four cars overflow on
purpose (560 vs 331, columns `[88, 118×4]`) and `scrollTo({left: 118})` lands column 2 flush
against the sticky label column, confirming the snap points and `scroll-padding-left`. Desktop at
1280px is untouched: `table-layout: auto`, `min-width: 640px`, columns `[180, 200×6]`, no snapping.

**Not verified in-browser:** the prev/next buttons' actual movement. They use
`behavior: "smooth"`, and smooth scroll animations are a no-op in the automation pane — an
identical `behavior: "auto"` scroll on the same element moves it, `"smooth"` fires no scroll
events at all. This is environmental and predates the change; what the change touches
(`compareColWidth()`) was confirmed to return the real column width (200 at desktop).

---

# TODO: Compare view follow-up — snapping, and two overlap bugs (2026-09-01)

Testing the section above on a real iPhone (Chrome/iOS) turned up three things. Two cars did fit
cleanly, but three still floated diagonally with no snapping, and the group header row painted over
the scroll container's scrollbar.

**1. A fixed 118px column was the wrong shape.** With three cars the table came to
`88 + 3×118 = 442` against a 331px scrollport — an overflow of **111px, less than one column**.
So there was no column-edge snap point to reach and the drag just floated wherever it landed.
The width has to come from the viewport, not a constant: a car column is now exactly half the
space left after the label column, `min-width: calc(88px + var(--compare-cars, 2) * (100% - 88px) / 2)`.
That one relationship gives everything — two cars come to exactly 100% (no scroll at all), and
three or more overflow by a whole number of car columns, so every snap point is one car wide.
Measured at 375px: columns `[88, 121.5, 121.5, 121.5]`, max scroll `122` = exactly one column.

**2. `proximity` snapping is advisory, and iOS mostly declined it.** Switched to
`scroll-snap-type: x mandatory`. The earlier reasoning against it — that a mandatory x-snap would
fight a mostly-vertical drag — was wrong: it constrains only the x axis, and a vertical drag simply
keeps whatever column x was already snapped to. Added `overscroll-behavior-x: contain` so a
horizontal swipe running off the end doesn't chain into the browser's back gesture. Verified the
landing positions with 3 cars: `30 → 0`, `70 → 122`, `110 → 122`, `200 → 122`, and at 122 the
second car's left edge sits at 105 — exactly the label column's right edge, so `scroll-padding-left`
is doing its job.

**3. Two sticky-overlap bugs, both pre-existing.**

- The group row is `<th>Group</th>` plus one empty `<td>` per car, and the rule styling it applied
  `position: sticky; left: 0` to the **tds as well as the th**. Each empty cell pinned itself to the
  scrollport's left edge, so the first car's 118px cell painted straight over the 88px label column
  and hid the group name — and, being in the positioned layer, over the scrollbar gutter too (which
  is what the iOS screenshot showed). Measured before the fix: that td sat at `left: 17, right: 135`
  while the label column ended at 105. The rule is visual-only now; the `th` still sticks because
  it's a `tbody th` and picks that up from the rule above.
- The header row's corner cell had `position: sticky; top: 0` but no `left: 0`, so while the body's
  label column stayed pinned, a scrolled-past car's *title* slid into the label lane even though its
  data cells were correctly disappearing underneath. Gave it `left: 0` and `z-index: 6` (it overlaps
  both the rest of the header at 5 and the label column at 4). This one affected desktop too, on any
  comparison wide enough to scroll.

**Verified.** Mobile 375px, 2 cars: `331/331`, no overflow, nav hidden, columns `[88, 121.5, 121.5]`.
3 cars: snaps between two clean positions, corner cell blank, no bleed into the label lane. Desktop
1280px unchanged — `table-layout: auto`, `min-width: 640px`, no snapping; scrolled to max with 6 cars
the corner cell stays exactly aligned with the label column (both `25 → 205`).

**Follow-up 2 (same day).** Two things left over from the phone test above:

- **Snapping stopped once you scrolled down the table.** The snap targets were the `thead th`
  cells, and Chromium only considers x-snap areas that *also* intersect the scrollport
  vertically — so past the header there were no candidates left and mandatory snapping quietly
  became a no-op. Confirmed by A/B with the header forced non-sticky and as the only target:
  `70 → 122` at `scrollTop: 0`, but `70 → 70` at `scrollTop: 900`. Fix: `scroll-snap-align`
  now also on `tbody td`. Body cells run the table's full height and every cell in a column
  shares the same x, so they all resolve to the same snap position. Verified snapping holds at
  `scrollTop` 0 / 300 / 900 / 1790 (max).
  (An earlier A/B seemed to show the *sticky* header failing even at the top; that was a
  stylesheet-injection race, not a real effect. The vertical-intersection rule alone explains it.)
- **Group name crossed the column divider.** "Performance & Drivetrain" is wider than the 88px
  label column even wrapped, and overflowed across the first vertical border. Per the user's
  suggestion, dropped the dividers on group rows only (`tr.group-row td { border-left: none }`) —
  the cells to the right are empty so there is nothing to collide with, and the row now reads as
  one full-width section band. Applies on desktop too, where it looks better than the old
  segmented version.

**Follow-up 3 (same day).** iOS hides overlay scrollbars while idle, so on a phone there was no
standing cue that the table continued past the viewport edge — it just looked like it ended.
Added `‹‹` / `››` chevrons in the group rows (the user's own suggestion, and the right home for
them: group rows repeat all the way down, so the hint stays on screen however far you have
scrolled vertically, and their cells are empty so there is nothing to displace).

Each is a sticky *cell* rather than an overlay, which avoids needing a wrapper element around the
scroll container. The right chevron pins the last group cell to the scrollport's right edge; the
left one pins the first group cell to `left: 88px` — deliberately the label column's width rather
than 0, so it parks beside the label instead of underneath it. (Sticking group cells at 0 is
exactly the bug fixed in follow-up 1; the fix there was not "never stick these cells", it was
"don't stick them at 0".) `updateCompareScrollNav` already computed both facts for the desktop
nav buttons — it now also toggles `.can-scroll-left` / `.can-scroll-right` on the container, so a
chevron only shows while there is actually more that way.

Scoped to `<880px`, which is exactly where the desktop `‹ ›` nav buttons are hidden — so each
viewport gets one affordance, not two.

**Gotcha worth keeping:** the first pass used `td:first-child` and silently never matched. A group
row is `<th>Name</th>` followed by the `<td>`s, so the row's first child is the `th` and no `td`
is ever a first child. `:first-of-type` is type-scoped and matches the first `td` regardless.
`td:last-child` happened to work (the last child really is a td) but is now `:last-of-type` too,
for symmetry and to survive anything being appended to the row later.

**Verified** at 375px with 3 cars: `››` on every group row at scrollLeft 0, `‹‹` parked beside the
label column at the scrolled end, and both absent with 2 cars (no overflow) and on desktop, where
the group cells stay `static`. Note when testing: the `scroll` event lands after the snap settles,
so reading `className` immediately after setting `scrollLeft` returns the previous state — the
screenshot is authoritative, not the synchronous readout.

**Follow-up 4 (same day).** Made the chevrons real controls rather than decoration, and enabled
them at every width — on desktop, clicking an in-context arrow beats hunting for a horizontal
scrollbar parked at the bottom of a tall table.

- They're now `<button class="group-scroll-btn">` rendered into the outermost cells of each group
  row (`js/render.js`), not `::before`/`::after` content. A delegated click handler on
  `.compare-scroll` pages by `compareColWidth()` — the same one-real-column distance the header's
  prev/next buttons use — so on mobile the existing `x mandatory` snap lands it on a column edge.
- `aria-hidden="true"` + `tabindex="-1"` on them. There are two per group row, ~16 in a full table,
  and putting them all in the tab order would bury the real controls. The compare header's own
  prev/next buttons are the accessible/keyboard equivalent and stay reachable.
- **New token `--compare-label-w`** on `.compare-scroll`: `180px` base, `88px` under 880px. The
  left chevron sticks at exactly the label column's width, so hardcoding 88px would have parked it
  180px too far left on desktop. The same token now feeds the label column's own width, the
  table's `min-width` maths and `scroll-padding-left`, which were three separate copies of that
  number before.

**Verified.** Mobile 375px / 3 cars: right click `0 → 122`, left click `122 → 0`, one exact column
each way. Desktop 1280px / 6 cars: label column 180px ending at x=205 with the left chevron cell
pinned at 205 and the right one flush against the content edge; right click `0 → 160` (clamped to
max), left click back to `0`.

**Open question for the user:** desktop now shows both the header's `‹ ›` pair and the in-table
chevrons. Harmless, but the header pair could go if the in-table ones are enough.

**Testing note (cost real time twice).** The Browser pane does not deliver native `scroll` events
for programmatic scrolls, so `className` reads stale right after setting `scrollLeft` and the
`.can-scroll-*` classes look broken when they aren't. Dispatching `new Event("scroll")` on the
container updates them immediately, which is also how to prove the toggle logic is correct.
Separately, `behavior: "smooth"` is a no-op in the pane — stub `window.matchMedia` to report
`prefers-reduced-motion` so the handler takes its `"auto"` branch and the scroll actually happens.

---

# TODO: Bigger compare checkbox on mobile (2026-09-01)

Tapping a card opens its detail modal, and the card footer's compare checkbox was 15px — small
enough that a thumb aimed at it regularly landed on the card instead, so you got the modal rather
than a tick.

Bumped to 22px (the requested +50%) inside `@media (max-width: 880px)`. Also gave
`.ev-card-add` `padding: 6px 8px 6px 0` with `margin: -6px 0`: the `<label>` already stops click
propagation for its whole area, so padding is what actually widens the safe zone, and the negative
margin spends the footer's existing slack instead of making every card taller. Hit area went from
~136×18 to 136×40; cards grew ~10px, most of that the checkbox itself.

Verified at 375px: checkbox 22×22, a click on it toggles compare with the modal staying shut, and
a point at the label's top-right corner — card territory before — now resolves to the label.
Desktop unchanged at 15×15.

---

# TODO: Compare URLs carry their ids (2026-09-01)

**Bug.** Open a car, hit "Compare all" from Similar Vehicles, then hand the page to another
device (or just reload) — you get the homepage. The URL said `/compare/similar`, which carries no
state, so 404.html's deep-link restore had nothing to rebuild from.

The id-encoding already existed (`compareSharePath`) but was wired **only** to the Share button.
Entering the compare view wrote a bare `/compare` or `/compare/similar`. Those were documented as
"cosmetic/analytics-only", which was a defensible call when compare was a within-session mode —
but the URL still *looks* shareable, and it is now routinely moved between devices.

**Fix — every compare URL carries its ids**, in the shape the user proposed:
`/compare/1-2-3` and `/compare/similar/1-5-21-122-123`.

- `router.js`: `compareSharePath(ids, { fromSimilar })` builds both forms; `compareIdsFromPath`
  accepts both and still returns null for the bare paths. Old `/compare/<ids>` links keep working
  unchanged. With an empty selection it returns the bare entry path rather than a dangling
  `/compare/`.
- `app.js`: `writeCompareUrl()` rebuilds the path from the live selection and is called on
  **every** change while compare is open, not just on entry — with ids in the path a stale URL is
  worse than a bare one, because it looks like it describes what's on screen. Removing a car in
  the compare table now updates the URL, which it never did before.
- The entry point is tracked in a module-level `compareFromSimilar` flag, set on entry and
  restored from the path on deep-link/popstate, so later removals keep the URL's shape.
- Share canonicalizes: it drops `/similar` before copying, since that segment records how *this*
  visitor arrived and means nothing to the recipient.

**Analytics kept intact.** The `/similar` segment existed to separate "clicked Compare" from
"clicked Compare all from similar cars" in GoatCounter, and ids would have fragmented that into
one row per combination of cars. `trackPageview(path)` now passes an explicit path, so pageviews
are still reported against `/compare` and `/compare/similar` while the address bar holds the full
restorable URL.

**Verified.** Router parser across 12 cases (both forms, bare paths, trailing slash, non-numeric,
zero, non-compare). Live: entering compare gives `/compare/1-2-3`; removing a car gives
`/compare/2-3`; "Compare all" gives `/compare/similar/1-5-21-122-123` and a removal there keeps
`/compare/similar/…`; Share rewrites `/compare/similar/5-21-122-123` to `/compare/5-21-122-123`;
removing the last car gives `/compare`, not `/compare/`. Deep-link restore through the real
404.html encoding (`/?p=/compare/similar/1-5-21-122-123`) rebuilds all five cars in the compare
view — the case that was broken — and the legacy `/compare/1-2-3` form still restores.

---

# TODO: Compare URLs get an origin car, and stop re-sorting (2026-09-01)

Follow-on from the ids change. Two related problems.

**1. The column/id order was never the selection order.** `selectedCatalogIds()` and the compare
table both did `state.cars.filter(...)`, i.e. dataset order, so any notion of "the first car" was
whatever came first in `evs.json`. It *looked* like ascending catalogId only because ids were
assigned sequentially as cars were appended — and per `SCHEMA.md` a new car takes `max + 1` and
numbers are never reused, so the first car inserted mid-file would have broken that illusion.

Proved it by opening the Kia EV6 (car 61) and hitting "Compare all": URL came out
`/compare/similar/39-61-104-113-120` with the **Ford Mustang Mach-E** as `ids[0]` and as the first
column. Earlier testing only ever used an Acura, which is car #1, so the origin was accidentally
first every time.

Fixed by iterating `state.compareSet` instead. A JS Set preserves insertion order, so that's the
order cars were added — or the order a link listed them. Order is now meaningful and preserved
end to end: `/compare/34-12-87` restores as 34, 12, 87.

**2. New URL shape carrying the origin car** (user's design):

```
/compare/12-87-34            hand-picked
/compare/12/similar/87-34    built by "Compare all" from car 12
```

The origin gets its own segment rather than a "first id is special" convention, so the anchor
survives a reload or a handoff. `compareIdsFromPath` is replaced by `compareRouteFromPath`,
returning `{ ids, originId }` — `ids` is the whole comparison in display order, origin first.

What the anchor does: pins that car as the leftmost column, suppresses its remove button
(`lockedId` in `renderCompareTable`), and turns "← Back to results" into "← Back to Kia EV6",
which opens that car's detail as a real navigation so browser-back returns to the comparison.
It's resolved through the live selection, so it degrades to null on its own if the car isn't
there. A link naming a since-removed car still opens the rest of the comparison, just unanchored.

**Ordering gotcha worth remembering:** the anchor has to be assigned *before* `renderAll()`, not
after. It was set inside `enterCompareUrl()`, which runs last in `compareAllSimilar` — so the URL
was right while the table rendered with no anchor at all (back label and masked X both missing).
The plain compare entry point clears it before rendering for the mirror-image reason: otherwise a
previous anchored session leaves a stale "Back to <car>" on an unrelated selection.

**Share is now just "copy the current URL"** — no rebuild, no canonicalisation, no history write.
The address bar is kept in sync with the selection on every change, so it already *is* the link,
anchor and order included.

**Analytics reverted to recording the real URL.** `trackPageview()` is back to no-args. Distinct
comparisons now show as distinct rows (the user's preference); "how often was Compare all used"
becomes a path filter on "similar" rather than a single row.

**Backward compatibility deliberately dropped** — the site has no real users yet, and compare
tables aren't statically rendered so crawlers never had them. Old `/compare/similar/<ids>` links
no longer parse.

**Verified.** Parser across 11 cases: both shapes, arbitrary order preserved and not re-sorted,
origin deduped out of the tail, trailing slash, zero/non-numeric rejected, bare `/compare` null.
Live, with the Kia EV6 that exposed the bug: `/compare/61/similar/39-104-120-113`, Kia first with
no X and 4 of 5 columns removable, "← Back to Kia EV6"; removing a car keeps the anchor; the back
button lands on `/2026/ev6/light-rwd` with the selection preserved and browser-back rebuilds the
anchored view. Deep-link restore through the real 404 encoding reproduces all of it. Re-entering
compare by hand gives an unanchored `/compare/61-104-120-113` with every X present.

**Known degenerate case:** remove every similar car and the URL becomes `/compare/61` (the anchor
has nothing left to anchor). In-session the header still reads "Back to Kia EV6"; reloading that
URL gives a plain one-car comparison. A comparison of one car with itself as origin isn't worth a
URL shape of its own.

---

# TODO: A record is one trim in its base configuration (2026-09-01)

**The question.** Volvo's EX60 comes as P6/P10 (drive) × Plus/Ultra (equipment) × 20/21/22
(wheels), and range and price move with all three. So is "drive + wheels" a trim?

**The answer: drive and equipment are trims, wheels are an option.** Not an EX60 quirk either —
**75 of 149 records list more than one wheel size**, 20 of them three or more (the BMW iX offers
20/21/22/23). Splitting on wheels would take the dataset past 240 records whose cards differ only
by a number, which makes the grid and the compare view worse, and it still wouldn't be complete:
EPA splits its own entries by charger speed and sub-package too.

So the rule, now written into `data/SCHEMA.md` under "A record is one trim in its base
configuration": **every figure in a record describes that trim's base configuration — standard
(cheapest) wheel, no options.** `msrp` already meant this; now range, performance and cargo say
so explicitly, and `wheelSizesIn` is documented as "what can be ordered", not "what these numbers
describe". Added an optional `range.wheelSizeIn` to record which wheel a figure is for.
Deliberately left unpopulated: set it when the standard wheel can be *sourced*, rather than
assuming the smallest in the array.

This also settles the EX60 P6 Plus flag, which turned out not to need settling — the record was
already right (Volvo-sourced 307mi for the standard car, with EPA's 22-inch 295mi entry explained
in `notes`). The open question was whether to formalise the prose, and the answer is the SCHEMA
rule rather than a data change.

## A real defect found while checking it

`links.epaWindowSticker` is defined by SCHEMA as a fueleconomy.gov URL, and `npm run fetch-epa`
derives `epaSizeClass` from **the id inside it**. Five records had picked up whatever
`range.source` happened to be:

| record | pointed at |
| --- | --- |
| `volvo-ex60-2027-p6-plus` | volvocars.com |
| `ford-e-transit-2026-cargo-van-low-roof` | insideevs.com |
| `porsche-cayenne-electric-2026-base` | edmunds.com |
| `porsche-cayenne-electric-2026-turbo` | edmunds.com |
| `tesla-model-y-2026-l` | tslna.com |

Not just mislabelled — **4 of the 5 were sitting in the `epaSizeClass` null list because of it**,
about 29% of that gap. Removed rather than repointed (the Cadillac Optiq precedent): in every
case the URL was already present on the same record as `range.source` or `review`, so nothing was
lost. The field now appears on 139 of 149 records and every one is a fueleconomy.gov link.

Added **audit check 10** so it can't come back, and verified it fires by temporarily pointing one
record at `example.com`. `npm run audit`: no flags.

**Process note:** cleaning up that negative control with `git checkout data/evs.json` silently
reverted the five real link removals along with the test mutation. Copy the file aside and
restore from the copy instead — `git checkout` can't tell a deliberate edit from a scratch one.

---

# TODO: Trim-depth pass — batch 1, Volvo EX60 Ultra (2026-09-01)

First batch of the trim-depth pass. The EX60 had only Plus for each powertrain; Volvo sells
Plus **and** Ultra across both, so two of its four trims were missing. Now 151 trims / 83 models
(1.82 per model, was 1.80).

**Added**, both sourced from Volvo's US configurator and equipment-level comparison:

| | P6 Ultra | P10 AWD Ultra |
| --- | --- | --- |
| MSRP | $66,395 | $68,745 |
| Range | 307mi | 330mi |
| Wheels | 21 std, 22 opt | 21 std, 22 opt |

Prices read directly out of the configurator rather than derived: Ultra is $66,395 and P10 AWD
adds $2,350, and selecting both showed $68,745. Worth noting the same +$2,350 reproduces the
existing P10 Plus record exactly ($59,795 → $62,145), which independently validates both.

Ultra's standard wheel is the **21-inch** — Plus's 20-inch isn't offered on it at all — so Ultra
is a genuinely different base configuration, not just a feature pack. `range.wheelSizeIn` is
still deliberately unset on all four records: Volvo publishes range per *powertrain* ("up to 307
miles" for P6), and the configurator shows the same figure on Ultra's 21-inch as on Plus's
20-inch, so there is no wheel-specific number to record without inventing one.

## Two corrections to the existing Plus records

Volvo's equipment-level comparison is column-per-level, so it settles what is standard vs optional
per trim. Two fields were wrong:

- **`seats.leatherAvailable: true → false`.** Nappa leather is not offered on Plus at any price —
  it's Ultra-only. The record's own note already said "leather (Nappa) ... are Ultra-trim/option
  items" while the field claimed it was available, so note and data disagreed.
- **`seats.heatedSteeringWheel: true → false`.** Optional on Plus, standard on Ultra. The record
  was also internally inconsistent: heated steering wheel and heated rear seats are *both*
  "Optional" on Plus, yet were recorded `true` and `false` respectively.

Resolved using the field labels as the contract, which is what a visitor actually reads:
`leatherAvailable` / `ventilatedAvailable` say **Available** and mean "can be had, standard or
option"; `heatedSteeringWheel`, `heatedRearSeats` and `builtInBoosterSeats` have no such suffix
and mean "standard on this trim". That reading also agrees with the base-configuration rule added
to SCHEMA earlier today.

- [x] *(Closed 2026-12-30: moved to "Open now")* **Dataset-wide consistency pass on the non-`Available` seat booleans.** Only the EX60 was
      checked here. Across 151 records `heatedSteeringWheel` is true on 88 and false on 17, and
      there is no way to tell from the data which reading each was entered under. Worth a sweep,
      but it is a research pass per record, not a mechanical fix.

## Extraction gotcha worth keeping

Volvo's comparison table renders "included" as `<img alt="Available">` — a checkmark icon with no
text. Scraping `innerText` therefore produces rows like `Heated rear seats | Optional` where the
second column is silently empty, and it is impossible to tell which level the lone "Optional"
belongs to. Two of my first three parses would have written the wrong column into the file. Read
the real `<tr>`/`<th>`/`<td>` structure and take `img[alt]` as the value.

`npm run audit`: no flags. `npm run sync-urls` corrected both new URLs (my hand-written slugs were
wrong — `p10-awd-ultra-dual-motor-awd`, not what I guessed). Verified in the app: 151 vehicles,
both new pages deep-link and render.

---

# TODO: epaSizeClass gap — 14 → 7 (2026-09-01)

`epaSizeClass` is generated by `npm run fetch-epa` from the id in `links.epaWindowSticker`, so a
record without a usable id is unclassified *and* uncovered by the audit's model-year and EPA-range
checks. 14 records were in that state.

## A second bad-link class, and a tightened check

Five of the 14 *did* have an `epaWindowSticker` — pointing at a fueleconomy.gov **PowerSearch
listing** rather than a vehicle entry. Right site, wrong granularity: `fetch-epa` reads the id out
of the URL with `/[?&]id=(\d+)/`, so a search page leaves the record exactly as underivable as a
wrong domain does, while looking correct in the data. Audit check 10 now requires both a
fueleconomy.gov host **and** an `?id=`. (This is the second distinct defect in one field today;
the first was 5 records pointing at manufacturer/review sites.)

## What actually fixed things: size class is a property of the vehicle

Only two records had an EPA entry matching them outright. The rest were unlocked by the principle
the EX60 record already established — **size class belongs to the vehicle, not to its trim, wheel,
charger or model year** — so a sibling entry settles it even when nothing describes the exact
record. Filled manually with the sourcing spelled out in `notes`, deliberately *without* adding an
`epaWindowSticker`, since the link would then claim to describe a car it doesn't:

| record | class | from |
| --- | --- | --- |
| Rivian R1S Dual-Motor Large | Standard SUV | **id 48746** — direct match |
| Rivian R1T Adventure Dual-Motor Large | Standard Pickup | **id 48756** — direct match |
| Rivian R1S Quad-Motor Max | Standard SUV | R1S Tri Max (48751); EPA certifies no Quad |
| Cadillac Optiq Luxury / Sport AWD | Standard SUV | 2026 OPTIQ AWD (49952); EPA has no 2025 Optiq |
| Chevrolet Silverado EV RST Max Range | Standard Pickup | Max Range WT (49639); EPA certifies Max Range only in WT |
| Tesla Cybertruck Cyberbeast | Standard Pickup | Cybertruck AWD (50039); EPA has never certified a Cyberbeast |

Worth noting the Optiq comes back **Standard SUV**, not Small — which changes the size-hub
candidate counts recorded earlier.

## The Rivian wheel question, now sourced but not settled

EPA splits the R1S/R1T Dual-Motor Large Pack by wheel: **20-inch = 300mi, 22-inch = 329mi**. Our
records say 329, so they describe the **22-inch** car, and they are now cited to the ids that
actually match (48746 / 48756) instead of a search page.

- [x] *(Closed 2026-12-30: settled: the 2027s use each version's standard wheel)* **Open:** the base-configuration rule says a record should describe the standard (cheapest)
      wheel. If the 20-inch is standard, both records should become 300mi against ids 48745 /
      48755 — a 29-mile change to a headline figure. Rivian's own site would not render in the
      browser (heavy JS behind a cookie wall), so which wheel is standard is still unconfirmed.
      The existing sourced figure was kept rather than guessed; resolving it needs one fact.

## The remaining 7 are genuinely underivable, not unfinished

EPA has published nothing for these vehicles, and unlike the cases above there is no sibling close
enough to borrow from without asserting something false:

- **Cadillac Escalade IQ ×2** — no Escalade IQ in EPA's Cadillac list for 2025 or 2026 at all. The
  gas Escalade is a different vehicle.
- **Porsche Cayenne Electric ×2** — every 2026 Cayenne entry is the combustion car (`nullmi`).
  Matches the record's own `range: "Pending"`.
- **Tesla Model Y L** — absent from EPA's 2026 Tesla list. Deliberately *not* borrowed from the
  standard Model Y (Small SUV): the L is a longer three-row body and could well classify
  differently, which is exactly the kind of guess this field exists to avoid.
- **Rivian R2 (2027)** — not yet certified; a new, smaller platform with no sibling to borrow from.
- **Ford E-Transit** — EPA does not rate it at all (commercial van above the rated weight class).

These will not be fixed by more searching; they need EPA to publish. `npm run audit`: no flags.

---

# TODO: Detail modal's close button was invisible (2026-09-01)

**Regression from today's sticky-header work.** The modal's top-right X vanished, leaving
backdrop-tap as the only way out — and on a phone the modal fills nearly the whole screen, so
there is barely any backdrop to tap.

Nothing was missing: `#modalCloseBtn` was in the markup and its click handler was bound. The
sticky `.modal-head` added earlier today carries `z-index: 1`, and `.modal-close` has
`position: absolute` with **no** z-index. `.modal-body` creates no stacking context — `overflow`
alone doesn't — so the two positioned elements compete directly and the head, which bleeds the
full width of the modal (measured 25→340 against a button at 304→334), painted straight over it.

Measured before the fix: the button existed at (304, 74) 30×30 and `visibility: visible`, but
`document.elementFromPoint` at its own centre returned `DIV.modal-head`. Invisible *and*
unhittable, while looking perfectly correct in the DOM.

Fixed with `z-index: 2` on `.modal-close`. Verified: `elementFromPoint` now returns the button
and clicking it closes the modal back to `/`.

**The comment I wrote on `.modal-head` asserted the opposite** — "z-index sits below .modal-close
(which is positioned on .modal, outside this scroll box)" — and that reasoning is wrong: being
outside the scroll box does not put an element on top when both are positioned in the same
stacking context and the other one raised itself. Comment corrected rather than left to mislead
the next reader.

**Testing note:** the fix looked like it had failed, because the browser served cached CSS
(`z-index` still read `auto` after a normal reload). Since the `?v=` cache-busting was removed,
verifying a CSS change in the pane needs a forced re-fetch — swap the `<link>` href to
`styles.css?bust=<timestamp>`, or `fetch(url, {cache: "reload"})` first to confirm the server
copy actually has the change.

---

# TODO: Safety ratings — investigated, deliberately not added (2026-09-01)

Prompted by a competing site showing safety ratings. Both public sources were checked and both
were rejected on coverage. Recorded here so this isn't re-investigated from scratch; no code was
written and no schema changed.

## NHTSA — public API, unusable coverage

`https://api.nhtsa.gov/SafetyRatings/...` is public, needs no key, and is shaped like the EPA
pipeline (list call, then per-vehicle fetch). It returns overall stars, frontal split
driver/passenger, side and side-pole, rollover plus rollover probability, and ESC/FCW presence.
It rates by model + body + **drivetrain**, not trim, so it would have been a vehicle property
shared across trim records — the same shape as `epaSizeClass`.

Coverage across our 151 records, measured:

| model year | rated | total |
| --- | --- | --- |
| 2024 | 2 | 2 |
| 2025 | 32 | 68 |
| 2026 | **0** | 68 |
| 2027 | **0** | 13 |

NHTSA has published nothing for 2026, and 54% of this dataset is 2026/2027. Two nuances that
don't rescue it: exact-name matching undercounts (NHTSA calls them `MUSTANG MACH-E BEV` and
`F-150 (SUPER CREW) LIGHTNING BEV`), and 6 of 8 sampled 2026 models do have a 2025 rating — but
carrying a prior year forward is a per-record judgement, not a rule, since a refresh invalidates
it. Rejected: a field that is empty for every 2026 and 2027 car is noise.

## IIHS — better coverage, but rate-limited and slug-fragile

IIHS licenses the numeric dataset, but its consumer rating pages are free, so the idea was to
link rather than store values: `https://www.iihs.org/ratings/vehicle/{make}/{model}/{year}`
(the body-style suffix in their own links is optional). Coverage genuinely beats NHTSA — the 2026
BMW i4 has an IIHS page, while NHTSA has never rated an i4 in any model year.

Measured 26 real pages against 42 genuine 404s in the 68 combos that answered — **38%, and that
is a floor**, since a naive slug is wrong for at least `ID.4` and `Equinox EV` and those counted
as 404s.

Three findings that make it more work than it looks:

- **Soft 404s.** A missing vehicle returns HTTP **200** with a page titled "404", so link
  validity cannot be checked by status code — only by reading `<title>`. Shipping unverified
  links means shipping links to error pages.
- **Cloudflare rate limiting.** A 429 with `retry-after: 3552` (~1 hour) arrived after well under
  100 requests. A bulk verification sweep is out; it would need a slow, cached, incremental
  checker in the shape of `epa-cache.json`.
- **Slugs need a hand-maintained map**, the same naming problem EPA and NHTSA both have.

Rejected on the same reasoning as NHTSA: partial coverage on a safety field is arguably worse
than none, because a blank reads as "no rating" rather than "not tested", and the build cost is a
polite verifier plus a slug map for a link that a third of records would carry.

**Measurement gotcha worth keeping:** the first NHTSA probe reported 0/151 because this repo runs
on Node v17, where `fetch` does not exist — the script's `try/catch` swallowed the ReferenceError
and every lookup looked like a miss. Use `node:https`, as the existing scripts do. Likewise the
IIHS probe's last 15 results were 429s, not misses; they were a contiguous block at the end of
the run, which is what gave it away.

---

# TODO: Trim-depth pass batch 2 — Genesis Electrified GV70 rebased to MY2027 (2026-09-02)

153 trims / 83 models now (1.84 per model). Per the agreed policy: **rebase to the current model
year rather than add trims at a stale one, and skip models whose maker's site is blocked.**

## Two models attempted, one delivered

**Audi Q6 e-tron — abandoned, and worth knowing why.** The trim ladder came out cleanly from
Audi's configurator (Premium quattro $64,500 / Premium Plus quattro $68,900 / Prestige quattro
$73,100, all 0-60 4.9s, 19-inch standard with 20-inch a $1,000 option). But it is **MY2027** while
our record is MY2025, EPA has no 2026 or 2027 Q6 entries at all, and Audi's own page contradicts
itself: the configurator says "Starting at $64,500" while the model card on the same page says
"Starting at $66,700 · Single or dual motors · 375 HP (RWD) | 456 HP (quattro)". With no EPA range
for the year and two different vendor prices, writing it would have meant picking one — exactly
the conflation risk this policy exists to avoid. Left alone.

**BMW i7 — blocked on sourcing.** EPA confirms three powertrains for MY2026 and we hold only the
middle one: eDrive50 RWD 314mi (id 49940), xDrive60 AWD 311mi (id 49945, ours), M70 xDrive AWD
267mi (id 49943). Ranges, ids and size class are solid; price, horsepower and 0-60 are not, because
**bmwusa.com returns "Sorry! There was a problem" on every URL and Edmunds renders an empty page**.
Both are blocking automation. Parked until a working BMW source turns up.

## Genesis Electrified GV70: 1 record → 3

MY2025 → MY2027, because nearly every headline figure moved:

| | MY2025 (was) | MY2027 (now) |
| --- | --- | --- |
| lineup | one Advanced trim, Prestige a $6,800 package | three trims |
| base price | $66,950 | **$58,500** |
| battery | 77.4 kWh | **84 kWh** |
| EPA range | 236 mi | **250 mi** |
| size class | Small SUV | **Standard SUV** |

| trim | MSRP | wheels | catalogId |
| --- | --- | --- | --- |
| AWD | $58,500 | 19" | 152 |
| Advanced AWD | $66,300 | 20" | 46 (rebased in place) |
| Prestige AWD | $70,650 | 20" | 153 |

All three share one powertrain — 320 kW / 429 hp (10-second Boost Mode allows 360 kW / ~483 hp),
516 lb-ft, dual 160 kW motors — so they differ only in equipment and wheels, exactly the trim
shape SCHEMA now defines.

**Range: 250, not 263.** Genesis's own product guide advertises "up to 263 miles", but EPA's
single 2027 certification (id 50634) says 250 and Genesis's web page quotes 250 as
EPA-estimated. 263 is an unqualified best-case claim; 250 is the certified figure. Note EPA does
*not* split the 2027 car by wheel (unlike 2026, where 19-inch was 263mi and 20-inch 243mi), so one
figure legitimately covers all three trims.

Other specs from Genesis's 2027 product-guide PDF, extracted with the stdlib zlib+regex technique:
84 kWh ("Battery System Capacity" — Genesis publishes no usable figure), 350 kW DC / 10.9 kW
onboard AC, 3,500 lb tow with brakes, 6.9 in ground clearance, 28.7 / 56.5 cu ft cargo.

## Fields deliberately left null rather than carried over

- [x] *(Closed 2026-12-30: tracked under "Landing page check")* `zeroTo60Sec` — Genesis publishes only "approximately five seconds". The old record's 4.2s
      was the MY2025 car's Boost-Mode figure and must not be assumed to still hold.
- [x] *(Closed 2026-12-30: top speed stays off the site, so no longer researched)* `topSpeedMph` — not published for MY2027.
- [x] `charging.portType`, `superchargerAccess` (filled 2026-12-30: NACS, yes; `heatPump` still open) — **the important ones.** The MY2025
      record said CCS1 with a free NACS adapter, but Hyundai Motor Group has been moving models to
      a native NACS port, and neither the product guide nor the web page states the connector.
      Carrying CCS1 forward would have been a guess on a field buyers filter on.

**Cost note for planning the rest of the pass:** a rebase is far more expensive than "add a trim".
Every field has to be re-verified against the new model year, and the honest outcome here is three
well-sourced records that are *less complete* than the one stale record they replaced. That is the
right trade — correct-with-gaps beats confidently-wrong — but it means the remaining 11 stale
single-trim models are a batch each, not a batch together.

`npm run audit`: no flags. `npm run fetch-epa` independently confirms all three as Standard SUV
from EPA id 50634 (note it silently reported "3 to fetch, fetched 0" on the first run — a
transient failure that succeeded on retry; the script counts failures but they are easy to miss).

---

# TODO: Correction — BMW was never blocking automation (2026-09-02)

The batch-2 entry above states that "bmwusa.com returns 'Sorry! There was a problem' on every URL"
and concludes BMW blocks automation. **That is wrong, and the conclusion was mine, not BMW's.**

I guessed at URL shapes — `/vehicles/bmw-i/i7.html` and `/vehicles/bmw-i-series/i7/bmw-i7-sedan.html`
— and both 404'd. "Sorry! There was a problem" is simply BMW's error template for a bad path. The
i7 actually lives under the 7-series: `/vehicles/7-series/sedan/bmw-i7-sedan.html`, which loads
fine in the same browser pane that I claimed was blocked.

**The correct URL was already sitting in our own data**, as `links.manufacturerSpec` on
`bmw-i7-2026-xdrive60`. Checking the record before guessing would have cost one command and saved
the whole detour — and would have avoided recording a false claim about a vendor.

The same doubt applies to the Edmunds "empty render" in that entry: I requested
`/bmw/i7/2026/` while the record cites `/bmw/i7/`. That may have been the identical mistake, so
**treat "Edmunds blocks automation" as unverified** rather than established. Rivian and the IIHS
429 are unaffected — the Rivian cookie wall and the Cloudflare `retry-after` were both directly
observed.

**Rule for the rest of the pass:** start from `links.manufacturerSpec` on the record being worked
on. Only guess a URL when the record has none, and never conclude "blocked" from a 404 — a block
looks like a challenge page, a 403 or a 429, not a site's own "page not found".

## What the working source then produced (i7, ready to write)

BMW has restructured the i7 for **MY2027**, so this is another rebase rather than an addition —
our record is MY2026 xDrive60. The M70 is **gone** for 2027, and the RWD eDrive50 has been
replaced by an AWD xDrive50:

| MY2027 trim | MSRP (BMW) | EPA range | EPA id |
| --- | --- | --- | --- |
| i7 xDrive50 | $106,200 | 354 mi | 50604 (20" all-season) |
| i7 xDrive60 | $124,700 | 344 mi | 50607 (20" all-season) |

Both AWD, both EPA "Large Cars". EPA splits by wheel *and* tire compound (20"/21", all-season vs
summer) but range is identical across the all-season entries, so the base-configuration figure is
unambiguous. BMW's own page quotes "up to 344-362 mi", consistent with these.

- [x] *(Closed 2026-12-30: done, see "BMW i5 and i7 batch")* **Still needed before writing:** horsepower and 0-60 per trim, battery kWh, charging rates,
      wheel sizes per trim, and above all the **charge port** — our MY2026 note says "BMW plans to
      add native NACS starting with the 2027 model year", so CCS1 must not be carried over. BMW's
      "See technical specifications" panel or a spec PDF is the next place to look.

**Paused mid-batch: fueleconomy.gov stopped responding (2026-09-02).** Started the ranked list with
the BMW i4 — the ideal first target, since it is the largest BMW gap (2 trims vs 4 EPA variants:
we hold eDrive40 and M60 xDrive, missing **eDrive35** and **xDrive40**) and, unlike the i7, it is
*not* in the staleness list, so it needs trims added rather than a rebase. bmwusa.com works.

EPA then went quiet — empty bodies from `/menu/options`, `/menu/model` and even a plain
`/vehicle/50188` lookup that had worked minutes earlier. Not a 404 and not a 429, just nothing, so
it reads as connection-level throttling rather than a bad request. Almost certainly self-inflicted:
`audit-coverage` made 112 menu requests at 120ms spacing on top of a day of individual lookups.

- [x] *(Closed 2026-12-30: car retired)* **Resume the i4 when EPA recovers.** Needs the ids and ranges for `i4 eDrive35 Gran Coupe
      (19 inch Wheels)` and `i4 xDrive40 Gran Coupe (18 inch Wheels)` — note the EPA model name
      *includes* the parenthetical, so `/menu/options` must be queried with the full string;
      querying the stripped name returns null. (The coverage script strips only for comparison.)
      Prices and specs then come from bmwusa.com, which is confirmed working.

**Politeness lesson, second time today.** IIHS returned a Cloudflare 429 with `retry-after: 3552`
after fewer than 100 requests; EPA went silent after a few hundred. Both were avoidable. The
coverage sweep is already cached and committed so it costs nothing to re-run, but per-variant
lookups are not cached at all — worth giving them the same `epa-cache.json` treatment before the
next big pass, and spacing anything bulk at 500ms+ rather than 120ms.

---

# TODO: Cached, rate-limited EPA client + i4 xDrive40 (2026-09-02)

## `scripts/epa.mjs` — one slow, cached client

Built after throttling ourselves out of fueleconomy.gov. Two rules, both load-bearing:

1. **Everything is cached, including `/menu/options`.** Resolving "which EPA id is the i4 xDrive40
   on 18-inch wheels" is the most repeated call in trim work and was being paid for every single
   time. Now in `scripts/epa-options-cache.json` alongside the vehicle and menu caches.
2. **A failed request is never cached.** EPA signals failure with an *empty body*, not a status
   code, so a failed call parses to the same `[]` as a make/year that genuinely has no entries.
   Caching that writes "this make has nothing" in permanently and every later run reads the lie.
   `ok` now tracks whether the HTTP call succeeded, separately from whether the result was empty.

Default spacing is **600ms**, not the 120ms that got us cut off (`EPA_DELAY_MS` overrides). Nothing
here is latency-sensitive — every caller is a batch job, and a warm run makes no requests at all.

**This was not hypothetical: 35 of the 112 cached menu entries were empty**, and there was no way
to tell a genuine "EPA has no 2028 data" from a request that failed during the throttle. All 35
were purged and re-verified through the new client, which reported no failures — so they are
legitimately empty, but we now *know* that rather than assume it. `audit-coverage` is refactored
onto the client and prints a warning if any make could not be checked, instead of silently
reporting a clean bill of health off missing data.

## BMW i4: 2 trims → 3

The ranked list's ideal first target — biggest BMW gap and *not* stale, so it needed a trim added
rather than a rebase. Added **xDrive40**: $62,300, 287mi, 396hp, 4.9s, 124mph, AWD.

Everything is vendor-sourced. BMW's configurator gives the price; its model page gives 0-60 and the
268-287mi range band; and the FAQ block on that page — which is where BMW actually publishes these
— gives horsepower (335 eDrive / 396 xDrive / 591 M60), top speeds (118 / 124 / 130) and the pack
(83.9 kWh gross, 81.2 kWh usable, *all* i4 models). EPA id 50192 is the standard 18-inch at 287mi;
50193 is the optional 19-inch at 268mi, and per the base-configuration rule this record is the
18-inch car. BMW's own 268-287 band matches both EPA entries exactly.

## A real limit on the coverage audit, found here

`audit-coverage` flagged the i4 as `2 trims vs 4 variants`, expecting eDrive35 **and** xDrive40.
Only xDrive40 exists as a product: **EPA certifies an i4 eDrive35 (id 50187, 251mi) that BMW does
not sell in the US** — it is on neither the configurator nor the model page. So section B
overcounts not only for wheel/charger splits but for **variants EPA certifies that are not sold
here**. The audit output is a lead list, never a to-do list; each entry still needs the vendor to
confirm the trim is real before it is written.

- [x] *(Closed 2026-12-30: car retired)* **BMW i4 M60 horsepower disagreement.** We record 593 hp; BMW's own FAQ says 591. Small, but
      it is the vendor contradicting us on a headline spec, so it wants one check rather than a
      shrug. Found incidentally while sourcing the xDrive40.

---

# TODO: R2, Bolt, Kona Electric and ID. Buzz recheck (2026-12-30)

All four are still on sale, so nothing was retired. Five missing trims were added (ids 323 to 327).

- **Bolt**: prices included the $1,395 destination fee ($28,995 and $32,995; now $27,600 and $31,600). chevrolet.com's model page leaves
  the fee out, but its configurator includes it. On the LT, the heated steering wheel is an option. Wireless charging is an option on both
  trims. The LT can have Super Cruise too. Equipment is from Edmunds' trims page
- **Kona Electric**: SEL and N Line added. Hyundai's compare-specs page has the full table, but it's hidden: read the page's `textContent`.
  It lists V2L as standard (adapter extra), heated front seats only, and no tow rating. The Limited's seats are synthetic leather. Hyundai's
  site only prices the SE now, so the other prices are Edmunds' minus the $1,495 fee. The free NACS adapter ended with cars bought by 2025-01-31
- **ID. Buzz**: Pro S Plus and both 1st Editions added. Our AWD price ($68,990) was for two-tone paint; VW's builder starts at $67,995.
  VW's spec PDFs and press kit agree with our other figures. Edmunds had about 30 new ones nationwide
- **R2 Premium RWD**: `onSaleDate` cleared, because Rivian's announcement says "available now". The note says there's no delivery date
- [ ] Price of Hyundai's NACS adapter for new buyers

# TODO: Lineup review (2026-12-28)

Every model checked for whether it is still made for the US and which model year is current. Sources
are maker statements via the trade press unless noted. EPA figures here come from the September cache:
fueleconomy.gov was down for maintenance (HTTP 503) on the day.

## Retired: 42 trims, 22 models

Removed from `data/evs.json` (now 112 trims, 61 models). Reasons and sources are in
`scripts/retired.json`; the full records are in git at `8bc57ba`. Dealers may still hold new stock
of some of these. Rule applied: the US version is no longer made or allocated.

- **Acura ZDX** (2), 2025-09: Discontinued by Acura after MY2024
- **Audi Q4 e-tron** (2), 2026-12: Audi of America confirmed no MY2027
- **Audi Q8 e-tron** (1), 2025-02: Production ended
- **BMW i4** (3), 2026-12: BMW confirmed production ended; MY2026 was the last
- **BMW iX** (2), 2026-04: BMW ended US allocation; MY2026 was the last
- **Ford F-150 Lightning** (2), 2025-12: Ford ended production
- **Genesis Electrified G80** (1), 2025-08: Genesis dropped it from North America
- **Honda Prologue** (2), 2026-12: Honda confirmed the end after MY2026; line closes this month
- **Hyundai Ioniq 6** (2), 2026-03: Standard car dropped from the US; only the Ioniq 6 N continues
- **Kia Niro EV** (2), 2026: EV powertrain discontinued; 2027 Niro is hybrid only
- **Mercedes-Benz EQB** (2), 2025-09: Mercedes confirmed not offered in the US after MY2025
- **Mercedes-Benz EQE Sedan** (2), 2026-10: Mercedes confirmed no MY2027 for the US
- **Nissan Ariya** (2), 2025: Dropped from the US for MY2026
- **Polestar 2** (2), 2025: Dropped from the US
- **Polestar 3** (2), 2026-06: Denied US authorization from MY2027; selling remaining stock
- **Polestar 4** (2), 2026-06: Denied US authorization from MY2027; selling remaining stock
- **Tesla Model X** (2), 2026-04: Discontinued by Tesla
- **Volkswagen ID.4** (2), 2026-04: Chattanooga production ended; no MY2027; ID. Tiguan is the successor
- **Volvo EC40** (2), 2026: No longer sold in the US
- **Volvo EX30** (2), 2026-03: Volvo Car USA confirmed the end after MY2026; dealer orders closed 2026-03-20
- **Mercedes-Maybach EQS SUV** (1), 2026-10: Mercedes confirmed no MY2027 for the US
- **Tesla Model S** (2), 2026-04: Discontinued by Tesla

## Kia batch (2026-12-28)

EV3 added (7 trims); EV6 and EV9 rebased to MY2027 (2 trims became 7, and 2 became 5). All from kiamedia.com's 2027
specification, features and pricing pages plus kia.com's trim comparison.

- **Highway Driving Assist is hands-on, so it is no longer marked hands-free.** Hyundai's 2026 US
  manual says "Always have your hands on the steering wheel" and Kia's manuals say the same. That
  fails SCHEMA's definition, so Ioniq 5 (2), Ioniq 5 N and EV9 (2) changed too.
- **EV6 Light tow rating** was 2,700 lb; Kia gives that trim none, so it is now 0.
- **EV6 GT-Line AWD** comes on 20-inch wheels only. We listed 19 as standard.
- **Links said "fueleconomy.gov" whatever they opened.** 29 records cite the maker or the press for
  range. Those now read "Range source", or are dropped when they repeat a link already shown.
- [ ] EV6 frunk volumes (1.8 RWD, 0.7 AWD) are carried over from MY2026; not found in Kia's 2027 pages
- [x] EV3 EPA links and `epaSizeClass`: done 2026-12-28 from Energy Star (see "EPA links" above)
- [ ] EV6 needs 2027 EPA links; Energy Star has none yet
- [ ] EV3 peak DC kW: Kia publishes only charging times
- **EV9 Light and Wind claimed features they lack.** Light had a heat pump, heated steering wheel and
  heated rear seats, and Wind had heated rear seats; Kia's 2027 sheets say otherwise. Level 2 is
  10.9 kW, not 11. Their "Review" link was Kia's own spec sheet; it is now Edmunds.
- [ ] EV9 needs 2027 EPA links; Energy Star has none yet
- [x] Lexus ES and RZ used a maker press release as their "Review" link: now Edmunds (2026-12-28)

## Ioniq 5 batch (2026-12-28)

Rebased to MY2027, 2 trims became 8, from hyundaiusa.com's trim comparison and Hyundai's 24 November
2026 price list. News coverage had the older $35,250 base price; it is now $35,350.

- **Peak DC charging was 250 kW and is now blank.** Hyundai's 2027 sheet says its kW figures are "max
  rates for chargers – not actual vehicle charging rates". This drops the Ioniq 5 from the 250 kW+ page.
- **0-60:** Hyundai publishes none. Limited AWD is Edmunds' tested 4.7s (was an unsourced 4.6). The
  base car's 8.5s had no source and is blank, as are the other trims.
- **Ioniq 5 N** (still MY2026): Hyundai's list has no heated rear seats, and rear cargo is 26.1, not 26.3.
- [ ] Find a tested or published peak DC kW and 0-60 for the other Ioniq 5 trims
- [x] Ioniq 5 2027 EPA links: done 2026-12-28 from Energy Star (see "EPA links" above)
- [x] Ioniq 9's 350 kW peak was the same charger-rating mix-up (see "Ioniq 9 batch" below)

## Ioniq 9 batch (2026-12-28)

Still MY2026, because Hyundai has not published the full 2027 price list. 2 trims became 6, from
hyundaiusa.com's trim pages and Hyundai's 29 July 2026 price list.

- **Peak DC charging was 350 kW and is now blank.** That is the charger's rating. Outside figures
  disagree: about 237 kW and a measured 215 (Electrek), 233 (evkx), 250 (evstats).
- **Frunk was wrong way round**: Hyundai says 3.1 cu ft for RWD, 1.84 for AWD.
- **S** has no AWD version. **Calligraphy** seats are H-Tex, not leather. V2L is on Limited and up only.
- **0-60** for SE and SEL (6.2s) is a manufacturer figure as reported by the press.
- **Tow**: the 2026 trim pages say 3,500 lb RWD and 5,000 lb AWD with trailer brakes. The 2027 media
  page says a 3,500 lb maximum, so check this again in the rebase.
- **Top speed**: 118 mph RWD, 124 mph every AWD trim, from evspecifications (see commit 710056b).
- [x] SE and SEL EPA link: done 2026-12-28 from Energy Star (see "EPA links" above)

## Two filter UI requests (2026-12-30)

- [x] **"Select all" / "Clear" on the long lists** (Make and EPA Size Class), so "everything except Kia" is two clicks
  - Everything checked gives the same results as nothing checked
  - With only a few unchecked, the chips read "Make: not Kia", and removing one checks it again (`excludedValues` in `js/filters.js`)
  - Not on wheel sizes: a car offering 19" and 20" still matches with 19" unchecked, so "not 19"" would be untrue
  - The links hide while you type in the list's search box
- [x] **Filters button stands out on mobile**: yellow outline, pale yellow fill and a darker shadow, with its own colors for light and dark
  (`--cta-*` in `css/styles.css`). It already showed a count when filters are on

## Ford E-Transit (2026-12-30)

MY2026 to MY2027. Sources are Ford Pro's overview and cargo van pages (open the collapsed sections for the spec tables) and ford.com's
E-Transit page. TrueCar shows 2027s at a dealer.

- **Old mistakes fixed**: price ($55,355 included a destination fee), V2L and heat pump (Ford lists both), the sliding door, and
  adaptive cruise, which is an option
- **Range** is 166 mi, from Ford. Our 159 is still on Edmunds' page
- **One record**: the four versions differ by roof and body length, not equipment, so taller roofs are covered in the notes
- [ ] Price of the 2027 NACS adapter: $200 is carried over. Ford now sells it bundled with a mobile power cord
- [ ] Ground clearance (6 in) is carried over; Ford's 2027 tables don't list it. Front trunk not mentioned either

## Jeep Wagoneer S recheck (2026-12-30)

jeep.com and Edmunds still sell it as a 2025, in two trims. We only had the Launch Edition; the Limited is new (id 322). Sources are
jeep.com's main and FAQ pages, Edmunds' trim page, Carvana's trim comparison and The Car Guide (Canada).

- **Launch Edition price** was $71,995, which included an older destination fee. It is $70,200 without. The Limited is $65,200
- **Battery** is 93.9 kWh usable (greencarscompare; evkx says 94), not 100.5. InsideEVs calls 100.5 usable, but it is the gross size
- **Leather** is no on both: the seats are synthetic
- **Heated rear seats on the Limited**: no. Jeep's FAQ implies they are standard, but Carvana and The Car Guide say otherwise
- **Hands-free driving** stays no. Edmunds lists it, but jeep.com calls the system "hands-on-wheel"
- **2026 model year**: EPA and KBB list one, but jeep.com and Edmunds don't sell it, so we stay on the 2025
- [ ] Towing: we show 3,400 lb; Edmunds and The Car Guide say 3,500
- [ ] Propulsion Boost Package price

## Jeep Recon recheck (2026-12-30)

At dealers: Edmunds counted 673 new ones nationwide. Still a 2026, and still only the Moab. Sources are jeep.com's FAQ, Edmunds'
trim page and GreenCars' review.

- **Price** stays $65,000. Jeep's site and some reviews show $66,995, which includes the $1,995 destination fee
- **Power** is 670 hp, not the 650 from the 2025 reveal. **Battery** is 93.9 kWh usable, the same pack as the Charger Daytona; 100.5 is the gross size
- **Leather** is no: the seats are synthetic. **Peak charging** (200 kW) is Jeep's claim, quoted by GreenCars
- **Ground clearance** stays 9.1 in, though the reveal said 9.4
- [x] **Wagoneer S battery**: had the same gross-for-usable mistake. Fixed, see above
- [ ] **2027 Recon**: Overland trim (about 240 mi expected, no price) and a NACS port, both reported but not announced on jeep.com
- [ ] Heat pump and V2L

## Slate Truck (2026-12-30)

One record (id 321), the two-seat pickup, added before deliveries like the BMW iX5: it has a price, open orders and the maker's
own range estimate. Slate posted on December 21 that production had started. No customer delivery had been reported by December 30.

- **On sale date** is July 2027, the earliest Slate's preorder page offers someone ordering now
- **Peak charging** is 120 kW, from Slate's FAQ. Edmunds says 90
- **Top speed, ground clearance and 17-inch wheels** come from evkx.net; the 11 kW home charging is from Wikipedia. Slate's own
  spec chart gives none of them
- [ ] EPA rating: replace the 205-mile estimate and remove `estimated`
- [ ] First customer deliveries, then recheck the on sale date
- [ ] **Squareback SUV** ($29,950) and **Fastback SUV** ($31,950), five seats, spring 2027. Add once Slate confirms their range
- [ ] V2L, heat pump, and whether the $500 "leather" seat covers are real leather

## Mercedes GLB Electric (2026-12-30)

Six new records (ids 315 to 320): the 250+ and 350 4MATIC, each as standard, Exclusive (+$2,500) and Pinnacle (+$6,050).
Sources are mbusa.com's model and configurator pages. Both versions are in stock (Mercedes-Benz of Valencia listed seven).

- **250+ range** (328 mi) isn't on Mercedes's site. electronmotion.com read 328 (code 83R) and 286 from EPA's November 19 listing.
  Canada's ratings match to the mile: 528 km on 18-inch summer tires, 460 km on 19-inch all-seasons
- **350 range** (282 mi) is on Mercedes's own page
- **Cargo** (28.9/68.3) is mbusa.com's figure. The December 2025 release says 19.1/60.6, measured the way that also gives the old
  GLB 20 instead of the 27 mbusa.com lists
- **Second-row sliding seats** are a $360 option, though the model page also lists them as standard
- [ ] EPA links and size class: Energy Star doesn't list the GLB yet
- [ ] Pinnacle contents: Mercedes's pop-up won't open for us. The Superscreen comes from a Canadian price article
- [ ] Tow rating, battery warranty, V2L and ground clearance: no US source found. Australia rates towing at 1,500/2,000 kg
- [ ] Whether the third row requires the Exclusive trim in the US, as it does in Canada

## Mitsubishi Eclipse Sportback EV (2026-12-30)

- **One record** (id 314): Mitsubishi sells one trim, and calls the Tech Package an option even though its site gives it a column
- **On sale**: Build & Price and offers are live, and Edmunds shows cars at dealers (about 50 new ones nationwide)
- **Hatchback**, to match the Leaf it's based on, though Mitsubishi calls it an SUV
- **7.2 kW home charging** is from EVchargingStations, and fits Mitsubishi's 6.5 hours for 20-80%. The Leaf went to 11 kW for 2027
- **V2L adapter and no tow rating** come from first drives (WardsAuto, The Green Car Guy). Mitsubishi's pages don't cover either
- [ ] EPA link and size class: not on Energy Star yet
- [x] 0-60, top speed and front trunk, filled 2026-12-30. Mitsubishi's spec page has none of them
  - 0-60 is 7: "about 7 seconds" in WardsAuto and The Green Car Guy. Swap in a measured time if one appears
  - Top speed is 99 mph: Plug'n Drive (Canada) lists 160 km/h, electronically limited, and the Leaf is the same
  - No front trunk, from one dealer's write-up (Ole Ben Franklin Mitsubishi). The Leaf has none either
- [x] **Top speed stays off the site** (decided 2026-12-30). 71 of 272 trims have none, 39 of them GM's, because the makers don't publish it.
  Keep the values we have, since `audit-data.mjs` uses them, but don't research more or mention top speed in notes

## Landing page check (done 2026-12-30)

- [x] Every page's list and intro read against the data. New cars had joined on their own
- **Three pages had died**: Nissan and Volkswagen fell below four trims, and Polestar has none left. Nissan and Volkswagen are back
  (`MAKE_KEEP` in `js/hubs.js`); Polestar redirects to the homepage. The short-lived `/electric-crossovers/` redirects to the SUV page.
  When retiring cars, check whether a make drops below four trims
- **Supercharger page** said the Electrified GV70 "cannot", when our value was blank. Blank is now worded separately from "no". The GV70
  does have access: genesis.com's 2027 page says so, and Genesis's owner guide gives 2026-and-newer cars a NACS port
- **Fastest charging**: the Electrified GV70's 350 kW was the charger's rating, so it's blank and off the page. The intro names models
  with no published peak figure (Ioniq 5, Ioniq 9, GV60, Electrified GV70, EV3, Recon)
- **Three rows**: added the Model Y Premium AWD, whose seven-seat layout is a $2,500 option, to match the Gravity
- **Larger SUVs**: the intro names SUVs left off for having no EPA class, and those EPA calls wagons
- **Wording**: trims were being called models. Intros give both counts, and name ties (Silverado EV and Sierra EV)
- [ ] Quickest page: 39 trims have no 0-60 time. Most are ordinary, but a few GM trucks might qualify if GM published one
- [x] Repetition: decided against grouping trims by model (2026-12-30). It hides what filters are for. Landing pages now have one-tap
  filters instead (`js/quickfilters.js`), chosen from each page's own cars so none can be empty. `quick` in `js/hubs.js` sets the order
- [ ] Electrified GV70: heat pump, front trunk, destination fee and an exact 0-60 still unknown

## VinFast VF8 and VF9 (2026-12-30)

- **Source**: the 2027 US spec sheets linked from vinfastauto.us, and prices from shop.vinfastauto.us. The 2027 VF8 sheet is short, so
  cargo, tow, clearance, Android Auto, wireless charging and the heated steering wheel rest on the 2024 US sheet
- **EPA**: 2027 ids 50639 (VF8 Eco), 50842 (VF8 Plus), 50641 (VF9 Plus) from the saved Energy Star list. EPA now calls them Standard SUVs
- **VF9 price** is $62,900 on VinFast's own shop. Our old $75,000 was well out of date
- [ ] VF8 Eco heated rear seats: the 2026-12-30 press release says standard, both spec sheets say no
- [ ] VF9 heat pump: ArenaEV says yes, EV Database says no; the 2027 US sheet doesn't list one
- [ ] Peak DC charging (150 kW) isn't on VinFast's sheets, and Autotrader.ca says 160 for the VF9
- [ ] One blog claims the 2027 VF8 has a NACS port. VinFast says nothing about it, so we kept CCS

## Porsche Cayenne Electric (2026-12-30)

- **Range**: porsche.com/usa/models/cayenne/cayenne-range/ is Porsche's own table of EPA figures by version. The configure page's "up to"
  figures need the no-cost Range Setup on the base and S, so we list the standard ones (base 317, not 322). The Turbos' standard tires are
  the all-season ones, so they get the higher figure (303, not 298)
- **Taycan Turbo corrected**: 292 mi, not 317, which takes the 21-inch Aero wheels. Porsche's Taycan table gives 317 on both rows; Porsche
  Clearwater's 2027 guide and EPA's 2026 list say 292. The other Taycans and the Macans match their standard wheels
- **Battery**: 113 kWh is the gross size. Motor1, Top Gear and EV Database give 108 usable
- **Size class**: EPA's 2026 class via mpgbuddy.com
- [ ] EPA links: not on Energy Star. EPA has rated the 2026s, so the ids exist
- [ ] A 2027 EPA listing for the Taycan Turbo, to settle 292 or 317
- [ ] Heat pump on US cars rests on Porsche's global press kit

## Porsche Macan and Taycan (2026-12-29)

- **Source**: porsche.com/usa's configure pages. `#technical-data-<code>` opens the full US spec sheet for each trim (read through the
  shadow DOM). Prices are the configurator's base MSRP
- **NACS ports**: Porsche's June 2026 release says so for the Taycan. For the Macan it's the spec sheet, which includes a "CCS DC Adapter",
  plus an owner's report. A Milwaukee dealer page still says a NACS adapter is included, which was true of the 2026
- **Home charging is 9.6 kW** (19.2 on the Macan GTS and Turbo), not 11
- **Tow**: Porsche lists 5,512 lb for every Macan but the base (4,409)
- The Taycan wagons aren't on the 2027 configure page
- [x] **Taycan wagons**: not adding. Porsche dropped the Cross Turismo and Sport Turismo from the US for 2027 over low sales, and its US site
  lists only the eight sedans. Canada keeps the 4S Cross Turismo, which explains the range table's 272 mi (checked 2026-12-30)
- Undid a mistake from the Audi batch: the e-tron GTs' ground clearance is 4.9 in again, not "N/A"
- [ ] EPA links for both models. Energy Star had no 2027 Porsches; the ranges are the EPA figures on Porsche's site
- [ ] Trunk size of the two Taycan Turbo GTs (KBB's columns look swapped)
- [ ] Which side the Macan's NACS port is on rests on one owner's report

## Audi Sportbacks, S6 and A6 (2026-12-29)

- **Added**: Q6 Sportback e-tron (Premium, Premium Plus, Prestige), SQ6 Sportback e-tron and S6 e-tron (Premium Plus, Prestige).
  Prices from Audi's 2027 release and builder. All 2027s
- **A6 e-tron**: now all six trims (three levels, rear- or all-wheel drive). The old quattro entry had 466 hp (456), $72,000
  ($72,600), no heated rear or ventilated seats (heated rear is standard, ventilated is optional) and 19- and 21-inch wheels (20 only)
- Audi's S6 newsroom page says $76,600; its release, model page and builder all say $79,600
- KBB lists heated rear seats and wheel as standard on the A6 Premium; Audi's builder lists only heated front seats, so both are "no"
- [ ] Hands-free by trim. Audi's model pages offer it on the A6, S6 and both Sportbacks but don't say which trims. Only the Q6 SUV
  Premium Plus list names it. Set to yes on Premium Plus and Prestige by the same pattern, no on Premium
- [ ] Ground clearance of the Q6 Sportback Premium and Premium Plus, and front trunk size of both Sportbacks. No source found
- [ ] Heated steering wheel: Audi's builder doesn't state it for the A6, S6 or Sportbacks. S6 from KBB, both Sportbacks from Edmunds,
  A6 carried over

## Audi Q6, SQ6 and e-tron GT (2026-12-29)

- **Q6 e-tron 2027**: Premium, Premium Plus, Prestige. **SQ6 2027**: Premium Plus, Prestige (there is no SQ6 Premium). Prices from
  Audi's July 2026 release (updated in September) and builder, which agree. Edmunds still has the older $68,900 and $73,100
- **RS e-tron GT is a 2027, S e-tron GT a 2026**: Audi's 2027 price table has only the RS, though EPA lists a 2027 S
- **Usable battery is 94.4 kWh**, not 100, which is gross. Q6 tow rating is 4,400 lb (Edmunds, iSeeCars), not 4,000
- **The charging adapter is $200**, not included (Audi's FAQ). Fixed on all Audis, the A6 included
- [ ] Price of hands-free driving after Audi's 3-year trial
- [x] Q6 and SQ6 Sportback added, see above
- [x] A6 e-tron rechecked and S6 added, see above
- [ ] S e-tron GT MY2027, if Audi releases one
- [x] Porsche's adapter really was included on the 2025s and 2026s. The 2027s have a NACS port instead

## Volvo EX90 and EX60 (2026-12-29)

- **EX90 stays a 2026.** Volvo's builder, spec page and inventory (404 cars) have no 2027s, and KBB (Dec 7) says prices aren't out
- **All five 2026 versions**, up from two, from Volvo's builder and spec page. Ranges now match the standard wheel: 20-inch on Plus,
  21-inch on Ultra. Before, the two were swapped
- Also fixed: power was in metric hp (456/680, now 449/670), max cargo 74.5 was 75.4, Ultra does have leather
- **V2L is "no" on the EX90**: the US manual has no page for it, and Volvo limits home backup to the 400-volt 2025 car. The EX60 has one
- **EX60 prices included the $1,395 destination fee**, so all four drop by that. Volvo's site always includes it
- **EX60 cargo** now follows Volvo's US spec page: 18.5 / 64.3 / 2.1 cu ft. Android Auto is included
- **EX60 on-sale dates**: P10s are at dealers. Volvo's builder says P6 deliveries start in 2027
- **Not from Volvo**: usable battery, and the Single Motor's 310 kW (EV Database); 8.5-inch clearance is from Volvo's Belgian page

## Rivian R1S and R1T (2026-12-29)

- **All eight 2027 versions**, up from three 2025s: Premium, Premium Long Range, Performance and Quad of each. Prices, power,
  0-60, towing, wheels and storage from rivian.com and its builder; ranges from EPA's 2027 entries, matched to the standard wheel
- **The old open question is settled**: the R1S comes standard on 22-inch wheels (329 mi) and the R1T on 20-inch (300 mi)
- **R1T Premium tows 7,700 lb**, not 11,000. The higher figure is the Performance and Quad
- **Battery warranty is 150,000 miles**, not 175,000 (that was the 2022-2024 Quad). R2 warranty checked: 120,000 is right
- Hands-free is now "yes" (Autonomy+). 120-volt outlets count as V2L; the 1,500 W figure is from owners citing the Owner's Guide
- Quad: three wheels at no extra cost. We list the 374 mi 22-inch Sport, the one in Rivian's advertised starting price
- **Not from Rivian**: battery 108.5 and 140 kWh (EVChargingStations.com). Our old R1S top speed of 110 mph had no source, now blank
- [x] *(Closed 2026-12-30: top speed stays off the site, so no longer researched)* Top speed of the Premium and Performance

## Tesla Cybertruck (2026-12-29)

- **Prices**: Cyberbeast $114,990 (was $99,990), AWD $82,490 (was $69,990)
- **AWD can't be ordered.** Tesla's configurator shows it greyed out, with the Premium AWD ($97,490), which we never listed.
  Kept for now because shoppers still look for it and inventory remains; the notes say so
- **AWD towing is 7,500 lb**, per Tesla's manual and compare tool. An earlier pass had "corrected" it to 11,000, which is the
  Premium AWD and Cyberbeast figure. Clearance 9.8 in (was 8), and the seat and front trunk blanks filled on both
- Stays MY2026: Edmunds and EPA have no 2027. KBB has a 2027 page but no specs on it
- **No expiration dates or "ending" marker** (decided 2026-12-29). Cars going off sale are handled in the periodic data check,
  the same way as old model years: see "Watch: ending, paused or unclear". Until then the AWD's row says "Available now" and
  its notes say orders are closed

## Tesla Model 3 (2026-12-29)

- **Now the four versions Tesla sells**, all MY2027: RWD, Premium RWD (new), Premium AWD (new), Performance. Price, range, 0-60,
  top speed and wheels from Tesla's configurator; trunk, clearance and towing from its US manual; warranty and home charging
  from its support pages
- **Corrected on the two we had**: trunk 21 cu ft (we said 15), V2L yes, Performance 316 mi and 5.0 in clearance
- **Performance towing is now 0.** The manual lists only 18 and 19-inch tires for towing and says not to tow on any others
- **Not from Tesla**: horsepower (CarsDirect), Premium battery 82 kWh (KBB), base RWD 225 kW (EVChargingStations.com, on the 2026)
- [ ] Base RWD battery: we had 60 kWh, KBB says 64. Folded-seat cargo: our 43 cu ft had no source, now blank
- [ ] EPA lists only the Performance (50861) for 2027. Add links for the other three when it does

## Tesla Model Y line (2026-12-29)

- **Now the five versions Tesla sells**, all MY2027: RWD, Premium RWD (new), Premium AWD, L Premium AWD, Performance (new).
  Price, range, 0-60, top speed and wheels from Tesla's configurator; cargo and clearance from its US manual
- **Corrected on the two we had**: base RWD has no heated rear seats and a 100,000-mile battery warranty (we said yes and
  120,000); cargo was 34.4 / 68 on both. V2L is yes on all since October 2026
- **Not from Tesla**: horsepower (Autoblog), Premium battery 82 kWh (KBB), base RWD 225 kW (EVChargingStations.com)
- [ ] Premium AWD horsepower: KBB says it rose, no figure found. Base RWD battery: estimates run 62 to about 70 kWh
- [ ] EPA has no 2027 entry for any of these four. Add links when it does; the 2026 ones (50040, 49743, 49744, 50253) are other cars
- [x] Recheck the Model 3 for 2027: done, see "Tesla Model 3" above

## Rivian R2 and Model Y L (2026-12-29)

- **R2 Premium**: on 2026-12-15 Rivian opened orders for a rear-wheel-drive Premium ($51,990, 365 hp, 345 mi), now added, and
  moved the AWD Premium we listed to 2027 at $54,990 (was $53,990, late 2026). From rivian.com/r2, its builder, and ev.com
- **R2, all**: 11 kW home charging from Rivian's own page. Hands-free was marked "no" on the Premium and is optional. Seat
  heating, ventilation and the heated wheel filled in. Performance on-sale date cleared: Rivian says "Available now"
- **Model Y L** is a 2027, not a 2026 (EPA id 50862). $63,990 (was $61,990), 496 hp (was 444, our own sum), 83 kWh (was 79),
  V2L yes, 6.5 in clearance. Cargo and tow limits are from Tesla's US manual
- [x] Rebase the other Model Ys to MY2027: done, see "Tesla Model Y line" above
- [ ] R2: top speed of both Premiums, V2L and wireless charging of all three
- [ ] R2 Standard: "coming spring 2027", from $44,990, 275 mi. Add when it can be ordered

## Estimated-range marker (2026-12-29)

`range.estimated: true` now marks ranges that are the maker's estimate rather than an EPA rating, shown as "450 mi (est.)".
Set on 35 records: BMW i3/iX4/iX5, Escalade IQ and IQL, Sierra EV, Hummer EV (not the pickup 3X), Silverado Trail Boss Max,
Lexus RZ and TZ, C-HR XSE, Gravity GT-S, R2 Premium, R1S Quad 2025, Cyberbeast, E-Transit. Kia EV6/EV9, Leaf, Silverado LT and
Trail Boss Extended, Hummer pickup 3X and EQS 450+ have no EPA link either, but their makers quote EPA figures, so they are not marked.

- Model Y L range corrected from 325 to 332 mi: Tesla's page says "332 mi, Range (EPA est.)"; 325 came from a fan site
- [x] Recheck the rest of the Model Y L against tesla.com: done, see "Rivian R2 and Model Y L" above
- [x] E-Transit moved to 2027 (see "Ford E-Transit" above)

## BMW i3, iX4 and iX5 (2026-12-29)

Added as 2027 arrivals, one trim each. Prices, equipment and per-wheel ranges are from BMW's US configurator (codes 273I, 27XV,
27SI). Dates: i3 "early 2027" (bmwusa.com), iX5 "first quarter of 2027" and iX4 "March 2027" (BMW's US releases).

- **Ranges are BMW's estimates**, on the standard all-season tires. EPA's site is down and Energy Star's copy has none of the three.
- **Battery**: BMW USA gives 112.2 kWh for the i3 and iX4, and its iX4 release calls that usable. The 108.7 in the press is
  the European figure. iX5: 144 usable per BMW's US release; its equipment list says 146.
- **iX4 power**: 463 hp in BMW's release, model page and equipment list; the configurator's trim card says 473. We use 463.
- [ ] Get EPA ranges, ids and size classes for all three once EPA or Energy Star lists them. Electrek (2026-12-07) says the i3
  is rated at up to 468 mi
- [ ] i3: US top speed, ground clearance, heat pump. European figures: 124 mph; trunk 420 L and front trunk 31 L (used, converted)
- [ ] iX4: US cargo sizes, ground clearance, heat pump. The European 490 L (17.3 cu ft) isn't comparable with the iX3's US 30.4
- [ ] i3 and iX4 hands-free renewal price. BMWBlog's $450 a year names the iX3, X5, 7 Series and i7 only
- [ ] iX5 ground clearance: 7.8 in is BMW's European figure (199 mm)
- [ ] Check first US deliveries in spring 2027, then clear the on-sale dates
- [ ] M60 versions of the i3 and iX4 are due later in 2027

## BMW i5 and i7 batch (2026-12-29)

i5 rebased to MY2027 with the xDrive40 added, i7 rebased to MY2027 as 50 xDrive and 60 xDrive (the M70 is gone), and the iX3
corrected. BMW's configurator opens a plain list of standard equipment for each trim, at
`bmwusa.com/standard-features.iframe.standard-features.<code>.html` (i5 275T/275V/275U, i7 277R/277Q, iX3 27IK). Sections are
collapsed, so read `textContent`. EPA ids and ranges were read from Energy Star.

- **Standard tires decide the range.** The i7 ships on summer tires (373/362 mi), not the all-season figures (354/344) noted
  in September. The iX3 is the reverse: all-season is standard (383 mi), and the 434 we showed needs no-cost summer tires.
- **Hands-free** is real on all three: BMW describes "attentive hands-free driving at speeds up to 85 mph". The iX3 and i7
  package costs $1,750 with four years included, then $450 a year ($37.50 a month here). The term and renewal are from BMWBlog
  (2026-11-23); BMW's site only says "term limited".
- **iX3 corrections**: home charging 15.4 kW (19.2 is DC from BMW's own wallbox), heated steering wheel optional rather than
  standard, on-sale date cleared because US deliveries began in September, towing 4,400 lb and folded cargo 65 cu ft from
  BMW's US release.
- **Heated steering wheel** was marked standard on the i5 M60; it is a $200 option.
- [ ] i5 0-60: BMW's 2027 configurator and model table say 5.4 / 4.9 / 3.7 s; its FAQ says 5.7 / 5.2 / 3.7. We use the first set
- [ ] i5 usable battery: we show 81.2 kWh for all three. BMW USA lists an 84.5 kWh pack, and its 2024 release calls 84.3 "usable"
- [ ] i5 home charging: BMW lists 11 kW on the M60 and 11.5 on the eDrive40. We show 11 for all three
- [ ] i5 hands-free subscription: BMWBlog says four years included, but gives no i5 renewal price, so the monthly cost is blank
- [ ] i5 eDrive40 and xDrive40: BMW says the 2027s are only in dealer inventory. A facelift is due for 2028, so recheck mid-2027
- [ ] i7 ground clearance: secondhand figures disagree (136 and 145 mm) and BMW's data sheet links now redirect. Left unknown

## Mercedes G-Class and GLC batch (2026-12-29)

G 580 rebased to MY2027 (one trim, keeps its id) and the new electric GLC added in the four trims Mercedes sells: standard,
Exclusive, Pinnacle and Pinnacle Plus. Sources are mbusa.com's model and configurator pages, the GLC quick reference guide on
media.mbusa.com and the MY2027 EV warranty booklet (marked draft). EPA ids and ranges were read from Energy Star.

- **G 580 charging** is now NACS plus J1772, with a CCS adapter included. Level 2 is 9.6 kW, not 11.
- **G 580 wheels** are 20-inch, not 18. Mercedes's 2025 guide says 20 as well, so the 18 was wrong all along.
- **G 580 battery warranty** is 8 years/100,000 miles in the booklet, not 10/155,000. TrueCar still says 10/155,000.
- **G 580 battery** stays at 116 kWh, the only figure Mercedes labels usable (2025 guide). mbusa.com now says 117 without
  saying which kind. Folded cargo (70.3) and V2L (unknown) are carried over.
- **GLC range** has two EPA entries: 331 mi on all-season tires (50855) and 350 on summer tires (50856, code ST). mbusa.com
  lists all-season as standard, so we show 331.
- **GLC is on sale**: Edmunds counted 1,685 in stock on 2026-12-22.
- **GLC battery warranty** (8/100,000) is from Edmunds; the draft booklet doesn't name the GLC.
- [ ] GLC wheels: the configurator adds $200 for every 20-inch wheel it shows, while the guide calls 20-inch wheels standard and
  Edmunds lists one at no charge. We price it without the $200. Recheck
- [ ] GLC ground clearance and V2L: not published by Mercedes or Edmunds
- [ ] GLC hands-free: same spring 2027 recheck as the CLA (see the next section)

## Mercedes EQS batch (2026-12-28)

EQS SUV and EQS Sedan rebased to MY2027 and split by trim: SUV 2 trims to 6 (400 and 550 4MATIC), Sedan 2 to 9 (450+, 500
4MATIC, 580 4MATIC), each standard, Exclusive and Pinnacle. The SUV 580 4MATIC became the 550 4MATIC, same 536 hp, and keeps
its id. The rear-drive SUV 450+ is retired. Sources are mbusa.com's model and configurator pages, media.mbusa.com, and
Edmunds' trim pages for what Pinnacle adds (mbusa.com's Pinnacle tab doesn't open for us).

- **Sedan powertrain** is all new: 122 kWh usable, 800 V, 350 kW, NACS port. 400-volt stations give up to 175 kW.
- **Sedan hands-free** is now no. We listed Drive Pilot; it isn't in the 2027 equipment list, and mbusa.com calls all current
  driver assistance Level 2.
- **SUV cargo** is 23 cu ft behind the second row on mbusa.com, not 31.
- **Heated steering wheel** is optional on every SUV and on the base Sedan; the Sedan's Exclusive and Pinnacle include it.
- **NACS adapter** is standard on the SUV, so its cost is $0.
- **Sedan 450+ range** (467) is Mercedes's stated EPA figure. Energy Star lists the 500 and 580 but no 2027 450+.
- [ ] Hands-Free Highway Assist (up to 85 mph) reaches eligible US cars in spring 2027. Mercedes names the CLA Electric, GLC
  Electric and S-Class for the California early-access program, and lists the EQS Sedan as MB.DRIVE capable. Recheck then:
  https://media.mbusa.com/news/mercedes-benz-to-bring-hands-free-highway-driving-and-point-to-point-driving-assistance-to-the-us
- [ ] EQS Sedan 450+: add the EPA link once it is listed
- [ ] EQS Sedan ground clearance (4.8 in) is carried over from the 2025; no 2027 source found

## Mercedes CLA and EQE SUV batch (2026-12-28)

Both rebased to MY2027 and split by the trims Mercedes sells: CLA 2 trims to 6, EQE SUV 2 to 4. The EQE SUV 500 4MATIC
is retired; the 350+ became the 320+ and keeps its id. Sources are mbusa.com's model and configurator pages, the CLA
quick reference guide on media.mbusa.com and Mercedes's MY2027 EV warranty booklet (marked draft). EPA ids and ranges were
read from Energy Star. mbusa.com serves our browser a text-only copy whose pop-ups don't open; the text is complete enough.

- **CLA cargo** is 10.3 cu ft plus a 1.4 cu ft front trunk, not 14.3 and 2.5.
- **CLA wheels** are 17-inch on the 250+ and 18-inch on the 350, not 19. EPA lists the 250+ twice: 374 mi (50365, code
  R22) and 317 (50659). Mercedes advertises 374 with the 17-inch wheels; InsideEVs says 317 is on 19-inch ones.
- **CLA wireless phone charging** is not on the base trim, which we had marked yes.
- **CLA leather** is a $1,450 option, so yes. The heated steering wheel is optional, which we had marked standard on the 350.
- **CLA V2L** is no: Mercedes says only that it is prepared for home and grid power (V2H, V2G).
- **CLA and Superchargers**: Mercedes says to check which ones match the car's voltage. The notes say so.
- **EQE adaptive cruise** comes only with the $3,400 Exclusive trim (Edmunds' trim page; mbusa.com lists it as optional).
- **EQE NACS adapter** is now standard equipment, so its cost is $0.
- **EQE 320+ battery** is 96 kWh; the 320 4MATIC's is 90.5.
- [ ] CLA ground clearance and folded-seat cargo space: Mercedes and Edmunds don't publish them
- [ ] EQE SUV ground clearance (6.5 in) is carried over from the 2025; no 2027 source found
- [ ] Hands-free on the CLA and EQS Sedan: see "Mercedes EQS batch"

## MINI batch (2026-12-28)

Countryman Electric rebased to MY2027 and split into the two trims MINI sells, Signature Plus and Iconic (1 trim to 2).
Sources are miniusa.com's specs page and configurator, MINI's March 2026 release and the 2025 US owner's manual for the
SE. EPA ids and ranges were read from Energy Star.

- **Cargo was wrong**: 24.8 / 56.2 cu ft, not 16.2 / 51.2, which look like European figures.
- **Level 2 charging** is 9.6 kW (MINI's US press kit, November 2024), not 7.4. Many sites say 11, which is the European figure.
- **Hands-free driving** was marked "no". MINI's website only says "Level 2", but the US manual (pages 242 to 244) has
  you take your hands off the wheel to activate Assisted Driving Mode Plus, below about 40 mph. It comes with
  Comfort Package Max, $2,400 on Signature Plus and $900 on Iconic.
- **Range** is 216 mi (EPA 50374). MINI's configurator still shows the 2025 figure of 212. EPA lists 214 on 19-inch wheels (50664).
- **No heated rear seats and no front trunk**: neither appears in MINI's equipment list or the manual.
- [ ] The manual read was the 2025 edition; check the 2027 one if MINI posts it
- [x] BMW i5, i7 and iX3 were marked "no" for hands-free, and `SCHEMA.md` called BMW Driving Assistant Professional
  hands-on. Both wrong, fixed 2026-12-29 from bmwusa.com

## Lucid batch (2026-12-28)

Air rebased to MY2027 with the Touring and Sapphire added (2 trims to 4), and the Gravity rebased with the new GT-S
(2 trims to 3). Sources are Lucid's comparison pages, its configurator and its owner's manuals. EPA ids and ranges
were read from Energy Star.

- **Ranges are lower than Lucid advertises on two trims**, because we use the standard wheel. The Air Grand Touring
  comes on 20-inch wheels (480 mi, not 512) and the Gravity Grand Touring on 21/22-inch ones (407, not 450). The
  smaller wheels are a no-charge choice on both, and the notes say so.
- **Gravity Touring towing** is 3,500 lb, not 5,999.
- **Gravity cargo**: our 120 cu ft included the front trunk. It is 111.9 plus 8.1.
- **Gravity third row** is an option on every trim. All three are marked three-row, like the EQS SUV, and the notes give
  its price. The Touring was marked two-row before.
- **Hands-free driving** was marked "no" on every Lucid. It comes with DreamDrive Pro: standard on the Sapphire, a
  $6,750 one-time option on the others, not offered on the Air Pure.
- **Gravity AC outlets** supply 1.8 kW each (owner's manual), so V2L is yes. The Air only charges other EVs.
- **Air ground clearance**: 4.9 in is the Sapphire's; the others are 5.6 (owner's manuals).
- **Air batteries** (84, 92, 117, 118 kWh) are from Lucid's 2024 and 2025 material. The 2027 pages give only module
  counts, and those match.
- [ ] Gravity GT-S: battery size, peak charging power and an EPA link. Articles say 123 kWh and 400 kW; Lucid doesn't
- [x] *(Closed 2026-12-30: top speed stays off the site, so no longer researched)* Gravity Touring top speed: third-party sites say 135 or 155 mph; Lucid doesn't publish one

## Lexus batch (2026-12-28)

RZ rebased to MY2027 (2 trims to 6), TZ added (3 trims), and the ES filled out with its Luxury grades (2 trims to 4).
Sources are lexus.com's trim comparison and the spec-sheet PDFs on pressroom.lexus.com. The PDFs only open from the
newsroom page, and the newsroom refuses `curl`; both work in the browser pane.

- **Battery warranty was wrong on the RZ**: we had 10 years / 150,000 miles, which is Lexus's hybrid battery
  warranty. Lexus's service page and the 2026 RZ warranty guide say 8 years / 100,000 miles for electric cars.
- **Lexus prices include delivery** on lexus.com and in its releases ($1,395 for ES and RZ, $1,550 for TZ). Ours don't.
- **RZ cargo follows the grade, not the drivetrain**: 34.1 cu ft on the standard grade, 34.9 on the others.
- **RZ heated rear seats** are only on the Luxury and F SPORT; the 2026 350e entry wrongly said yes.
- **RZ battery**: the spec sheet says 74.69 kWh for every trim; lexus.com and the release say 76.96 for the 550e, which we use.
- **TZ Luxury 0-60**: 6.5 s on lexus.com, 6.4 in the spec sheet. We use lexus.com.
- **Traffic Jam Assist counts as hands-free**: Lexus's ES and TZ releases say "hands-free steering assistance". On the ES
  Premium it is in the Convenience Package on lexus.com, though the August spec sheet says not offered.
- **`onSaleDate` "2027"** is new, for cars whose maker says only "early 2027". Blank would display as "Available now".
- [ ] RZ and TZ need 2027 EPA links, and the TZ an `epaSizeClass`; Energy Star has none yet
- [ ] RZ AWD tow rating: the sheet prints 1,500 and 3,500 lb without explanation. We show 1,500
- [ ] Lexus Drive Connect price: not found on lexus.com or support.lexus.com. Toyota's equivalent plan is $15 a month
- [ ] TZ: front trunk and heat pump not confirmed. lexus.com shows "Parser Error" where the 3,500 lb tow package should be
- [x] Past on-sale dates still showing on cars now at dealers: Jeep Recon cleared 2026-12-30

## EPA links (2026-12-28)

fueleconomy.gov has been down since between December 11 and 14, per archived copies (The Autopian), with no reason or
return date given. Energy Star's EV finder copies the same records under the same ids and still works.

- **Visitors now go to Energy Star.** `FUELECONOMY_DOWN` in `js/fields.js` sends every EPA link to the matching Energy
  Star page. The data still holds fueleconomy.gov URLs, so set it to `false` when the site returns.
  All 64 records already linked were checked: each has an Energy Star page with the range we show.
- **71 entries gained an EPA link** and 13 a size class, each checked for make, year, drive and range.
- **To list a year**: `.../electric-vehicles-and-hybrids/results?vehicle_type_filter=Electric+Vehicle&year_filter=2027&page_number=0`
  (20 a page; `make_filter=` narrows it). Loads with `curl`; keep 1.5 s or more between requests.
- **EX60**: EPA now rates the 22-inch wheels separately (295 mi P6, 312 mi P10), so 50874 and 50696 are the cars we list.
  The four EX60 notes were written for us, not visitors, and are rewritten.
- `npm run fetch-epa` and `find-epa-id` still call fueleconomy.gov, so they won't work until it is back.
- [ ] Not on Energy Star: EV6, EV9, Leaf, Silverado EV, all GMCs, Escalade IQ and IQL, C-HR XSE, R2 Premium (EPA lists only
  the Performance), Cyberbeast, Model Y L, Cayenne Electric, E-Transit

## GV60 and Mach-E batch (2026-12-28)

Genesis GV60 rebased to MY2027: RWD, AWD, Prestige AWD and Magma. Performance AWD is retired. The Mach-E stays
at MY2026, with its three entries corrected against ford.com.

- **GV60 sources**: genesis.com's model-compare page for RWD, AWD and Prestige; Genesis's Magma page and its 37-page
  spec sheet (`gs-1782-2027-gv60-magma-spec-sheet-slidespdf` on s7d1.scene7.com) for the Magma.
- **EPA links are filled in** (50635 to 50638). They were read on Energy Star's mirror because fueleconomy.gov still
  returns 503; all four ranges match Genesis. The Magma sheet's "~230" is an estimate that predates EPA's 222.
  Energy Star detail pages load with plain `curl` at `/details/<EPA id>`, one at a time.
- **GV60 `maxDcKw` is now null**: the old 350 was the charger's rating, not the car's. The three Electrified GV70
  entries got the same fix on 2026-12-30.
- **GV60 `level2Kw` 10.9** is stated in the Magma sheet and was the 2025 figure for the others; Genesis doesn't state
  it for the 2027 RWD, AWD or Prestige.
- **Mach-E corrections**: usable battery 73 / 88 / 91 kWh for Select / Premium extended / GT (we had 68 / 91 / 88);
  Premium AWD extended is 370 hp and 4.2 s (had 346 and 4.8); GT 0-60 is Ford's 3.8 (had Edmunds' 3.7); front
  trunk 2.6 cu ft (had 4.8); GT max cargo 59.5 (had 59.7); standard wheels only. Premium AWD extended is $48,345 (had
  $48,845): Edmunds lists $43,595 plus $4,750, and Ford Authority gives the same total.
- **Mach-E MY2027 facts** (Ford, 2026-10-22): 88 kWh standard on Select and Premium, 91 on GT and Rally; from $39,995;
  Trail is a $2,295 package on the Select eAWD, arriving Q1 2027. Ford Authority's prices before destination: Select RWD
  $39,995, Select AWD $42,995, Trail $45,290, Premium RWD $42,995, Premium AWD $45,995, GT $50,995, Rally $55,290.
- [ ] GV60: heat pump (Genesis listed one for 2025; nothing found for 2027)
- [ ] GV60 RWD, AWD, Prestige: 0-60, top speed, front trunk size
- [ ] Mach-E: add the missing trims at the 2027 rebase (Select AWD, Premium RWD, Rally, Trail)

## Dodge and Fiat batch (2026-12-28)

Charger Daytona rebased to MY2027 (Scat Pack and Scat Pack Plus, each as a two-door and a four-door) and
Fiat 500e to MY2026 (Pop and Icona). The electric Charger R/T is retired.

- **Charger source**: Stellantis's own MY2027 spec sheet (`view-spec.do?id=27791`) and feature-availability sheet
  (`id=27792`) on media.stellantisnorthamerica.com. dodge.com's 2027 Charger pages list only the gas cars, so
  they can't confirm the electric one. Prices are from Dodge's 2026-06-02 press release.
- **Two- and four-door are separate entries** because door count, price and ground clearance (5.5 / 5.6 in) differ.
- **Charger range**: 267 is Dodge's "Range (EPA)" for MY2027, labelled "top range". The only standard tire is the
  305/35ZR20 all-season, so it is taken as the standard-tire figure. 241 belongs to the Track Package's 325 rear tires
  (EPA MY2026, id 49650). The old 279 was EPA's MY2025 figure.
- **500e range**: 141 is EPA's all-season figure (MY2025 id 48704; Edmunds lists the same for MY2026), and
  all-season tires are standard. 149 is the summer-tire figure we held before.
- **500e 0-60** is 8.5 s from Fiat's page, replacing 7.8. Edmunds measured 8.1.
- **Energy Star's EV finder mirrors fueleconomy.gov** (same record ids) and was up while fueleconomy.gov returned
  503: `energystar.gov/products/ev_chargers/electric-vehicles-and-hybrids/results?search_text=...`. It had 173 MY2027
  records on 2026-12-28, so it may be able to fill the 2027 EPA links listed in the batches below.
- [ ] Charger Scat Pack Plus front trunk size: standard on the Plus, no volume published
- [ ] 500e: heated steering wheel, front trunk, cargo with the seats down
- [x] 2027 Charger and 2026 500e EPA links: done 2026-12-28 from Energy Star (see "EPA links" above)

## GMC batch (2026-12-28)

Sierra EV (2 trims to 6), Hummer EV Pickup (1 to 3) and Hummer EV SUV (1 to 2) rebased to MY2027 from
gmc.com's model pages and builder. The pickup's 24-module battery gets its own entry because it changes
power, range, 0-60 and price; it is a $9,995 option on the 3X.

- **Old errors fixed**: CarPlay and Android Auto were "yes" on all four (Edmunds: none), Sierra DC charging was
  350 kW on both (220 Standard, 300 Extended, 350 only on Max), and Super Cruise and heated rear seats were
  "yes" on the Elevation Standard Range (the builder: not available).
- **Sierra towing** is from the 2027 order guide as reported by Pickup Truck + SUV Talk (8,500 / 12,500 / 12,300 /
  10,200 lb). GMC's page confirms 12,500 and 12,300 for the Extended Range. GMC's dealer listings show 12,500 even
  on a Standard Range truck, so they look like model maximums and weren't used.
- **Sierra horsepower by trim** is from GM Authority's table; GMC's page confirms the 645, 750 and 760 maximums.
- **Range** is GMC's 2027 estimate. The builder still shows 2026 figures (283 and 410 for the Sierra).
- **Hummer 3X DC charging**: GMC says up to 350 kW on the 3X pickup but 300 on the SUV and 2X, which share the
  standard battery. So 350 is on the 24-module entry only. Inferred, not stated by GMC.
- **Hummer battery** kWh: 170 (20-module) and 205 (24-module) are the figures for the same packs in the Sierra EV.
  Edmunds gives 212 for the Hummer's 24-module pack.
- [x] *(Closed 2026-12-30: top speed stays off the site, so no longer researched)* GMC and Hummer top speeds: GM publishes none, so the old 112 and 106 were dropped
- [ ] Hummer 3X towing with the 24-module battery
- [ ] What "Luxury Seating" is made of (Sierra Denali, Hummers); leather is unknown there, not "yes" as before
- [ ] Hummer 3X pickup 0-60 on the standard battery; Sierra 0-60 for the Elevation Standard, both AT4s and Denali Extended
- [ ] All eleven need their 2027 EPA links; Energy Star has none yet

## Second Cadillac batch (2026-12-28)

Cadillac Vistiq (2 trims to 3) and Escalade IQ (2 to 3) rebased to MY2027 from cadillac.com's spec pages and
builder, and the longer Escalade IQL added as its own model (3). Luxury and Sport share an entry, as before.

- **Old errors fixed**: CarPlay and Android Auto were "yes" on both (Edmunds: neither), leather was "yes"
  (GM says neither uses any: Inteluxe is PVC, Nouveauluxe polyurethane), and the Escalade IQ's home
  charging was 11.5 kW (Cadillac: 19.2 standard).
- Vistiq front trunk is 0: Electrek and AAA both say it has none.
- 0-60 stays on Cadillac's figures, with the measured time in the note, so the IQ and IQL compare fairly.
- [ ] Escalade IQ and IQL range is Cadillac's estimate; EPA had no entry for either in 2025 or 2026
- [x] Vistiq 2027 EPA links: done 2026-12-28 from Energy Star (see "EPA links" above). Escalade IQ and IQL are not listed

## Cadillac batch (2026-12-28)

Cadillac Lyriq (2 trims to 8) and Optiq (2 to 5) rebased to MY2027 from cadillac.com's spec pages and its
builder's `/compare` page, which needs `&trim=` in the address to load.

- **Luxury and Sport share an entry.** The builder shows them differing only in styling and $500 to $605, so
  each pair is one record at the Luxury price. That dropped the Optiq Sport AWD (id 23), which is still sold.
- **Old errors fixed**: Super Cruise was $25 a month (cadillac.com: $39.99, now on the Vistiq and Escalade IQ
  too), the Lyriq Luxury and Sport had ventilated and heated rear seats they don't offer, the Optiq's
  clearance was 7.78 inches (Cadillac: 6), and both now have a native NACS port.
- Lyriq-V Premium's 285 miles with the 19.2 kW charger matches Energy Star's listing.
- [ ] Lyriq RWD towing is blank: Cadillac's spec page says 3,500 lbs, GM Authority says GM rates it at zero. The owner's manual or GM's trailering guide would settle it
- [ ] No 0-60 test found for the regular 2026-27 Optiq (315 or 440 hp); front trunk also unconfirmed
- [ ] Lyriq RWD 0-60 is blank: Car and Driver's 5.7 is reported against 340 hp in one place and 365 hp in our own older notes. Find the original test
- [x] 2027 EPA links: done 2026-12-28 from Energy Star (see "EPA links" above)

## Silverado EV batch (2026-12-28)

Chevrolet Silverado EV rebased to MY2027: LT (Standard and Extended Range) and Trail Boss (Extended and
Max Range), the four trims in Chevrolet's builder. Neither 2026 trim survived, so both are retired.

- **Work Truck left out.** GM Authority reports the Standard Range one closed to orders in October 2026
  (a few were still in Chevrolet's dealer inventory on 2026-12-28). The Extended and Max Range ones are
  fleet-only, at $69,300 and $84,400 on gmfleet.com. Re-add if Chevrolet reopens the $53,500 one.
- **Old errors fixed**: Apple CarPlay and Android Auto were "yes" (Edmunds: neither), fast charging was
  350 kW on every battery (Chevrolet: 220, 300 or 350), and leather was "yes" (it's synthetic).
- Horsepower is GM Authority's 2027 table; Chevrolet publishes only the 750 hp maximum. Tow ratings for the
  Standard and Max Range come from trucks in Chevrolet's inventory.
- Trail Boss Max range: the model page says 478 miles (GM estimate); the builder's 493 is the Work Truck's.
- [x] CarPlay on the Sierra EV and Hummer EVs: Edmunds says neither has it, fixed 2026-12-28
- [ ] 410 miles for both Extended Range trims is GM's 2026 figure; check it against EPA's 2027 entries, and add EPA links

## Chevy batch (2026-12-28)

Chevrolet Blazer EV (LT and RS, FWD and AWD, plus SS) and Equinox EV (LT 1, LT 2 and RS, FWD and AWD)
rebased to MY2027 from chevrolet.com's model pages and its builder. The builder's `/compare` page
marks every feature Standard, Available or Not Available per trim, and `/summary` splits out destination.

- **Advertised price you can't buy**: the Equinox LT 1 AWD is listed at $38,695, but the builder adds
  Comfort ($1,455) and Active Safety 2 ($545) and puts them back when removed. We store $40,695.
  Check `/summary` for forced options on other GM models.
- **Old errors fixed**: LT heated steering wheels were marked standard (optional on the Blazer LT and
  Equinox LT 1 FWD), the Equinox RS had "leather" that is synthetic, the Equinox LT 1 had a tow rating
  it doesn't have, and the Blazer LT had no Super Cruise when it is optional.
- Blazer FWD 0-60 is now blank: the old 8.0 had no source and no published test was found.
- Towing by trim is from GM Authority; it matches where the builder offers a hitch.
- Super Cruise is $39.99 a month on chevrolet.com, after three years included. Also filled in on the
  Bolt RS and both Silverado EVs, which that page names.
- [x] GMC Super Cruise price: gmc.com says $39.99 too, done 2026-12-28
- [x] 2027 EPA links: done 2026-12-28 from Energy Star (see "EPA links" above)

## Leaf batch (2026-12-28)

Nissan Leaf rebased to MY2027 from Nissan's 2026-12-17 US press kit (price sheet and trim-by-trim spec
table): SV+ kept, Platinum+ added, S+ retired because Nissan dropped it for 2027.

- **Old errors fixed**: V2L was "no", but every trim has it (the SV+ through an adapter, the Platinum+
  also through a cargo outlet). Our 2026 records said 11 kW Level 2; that is new for 2027.
- nissanusa.com still showed only the 2026 on 2026-12-28, S+ included, so the links go to the press kit.
- [ ] Nissan gave no on-sale date, so `onSaleDate` is blank and the page reads "Available now"; check it has reached dealers
- [ ] Point `manufacturerSpec` at nissanusa.com once it shows the 2027
- [ ] Needs 2027 EPA links; Energy Star has none for the Leaf yet

## Toyota batch (2026-12-28)

bZ (2 trims to 5) and bZ Woodland (2 trims) rebased to MY2027 from toyota.com's full-spec pages and
Toyota's August 2026 releases, which say both are unchanged from 2026.

- **Old errors fixed**: the bZ was "no" for heat pump (Toyota's 2026 release lists one), V2L (every bZ
  has a 1500W cargo outlet) and the Limited's ventilated seats (standard). Old prices included
  delivery. The base Woodland was "no" for heated rear seats and wheel; both are standard.
- **Limited AWD range is 278**: Toyota's 2027 release says both 278 and 299; its spec page says 278.
- **Hands-free is "yes" on the bZ Limited only.** The XLE does not get Traffic Jam Assist and Toyota's
  Woodland pages never mention it. Toyota's releases tie it to Remote Connect ($8), but its bZ page
  and support article say Drive Connect, which comes in the $15 plan.
- **Woodland 0-60** is 4.5s in the 2027 release; the 2026 release said 4.4.
- [ ] bZ and Woodland: no top speed published. Woodland front trunk not confirmed (Edmunds says the bZ has none)
- **C-HR** added with both trims. Its V2L outlet is in Toyota's release but missing from the spec page,
  so absence from that page is not a "no". XSE heated rear seats are an option, so not "standard".
- [ ] C-HR: heat pump and top speed not confirmed
- [x] 2027 EPA links and the C-HR's `epaSizeClass`: done 2026-12-28 from Energy Star (see "EPA links" above), except the C-HR XSE (273 mi), which is not listed

## Subaru batch (2026-12-28)

Solterra (2 trims to 4) and Uncharted (2 to 3) rebased to MY2027 from subaru.com's trim tables and
Subaru's June 2026 price releases.

- **Range**: Subaru's press release swaps the Uncharted Sport and GT. Its spec table, EPA's 2026
  entry for the GT, and the wheel sizes all say Sport 287, GT 273.
- **Hands-free is now "yes"** on every Solterra and the Uncharted Sport and GT: Subaru describes
  Traffic Jam Assist as hands-free up to 25 mph on major highways. $15 a month (Premium Plan) after
  a 3-month trial; older coverage says $16 after a year.
- **0-60**: Solterra XT 4.8s and Uncharted GT 4.2s are Edmunds tests. The GT's old 4.7 had no source.
- **Top speed**: Solterra XT 101 mph is Car and Driver's, as reported by Electrek.
- The old Uncharted notes said it was on a different platform from the Solterra; that claim is gone.
- [x] Lexus ES/RZ may offer the same Traffic Jam Assist: yes, checked 2026-12-28 (see "Lexus batch")
- [ ] Solterra heat pump: was "no" on the 2025, not confirmed for the redesigned car, so blank
- [ ] Uncharted: no source for a V2L outlet either way; Sport needs a 0-60 and top speed
- [ ] Solterra Premium and Limited (233 hp) need a 0-60 and top speed
- **Trailseeker** added with 3 trims. Subaru lists a "Touring Leather" at $300 more; that is an
  upholstery option, so it is `leatherAvailable` on the Touring and not a trim.
- [ ] Trailseeker: heat pump, front trunk and top speed not confirmed (two aggregators say 112 mph)
- [x] 2027 EPA links and the Trailseeker's `epaSizeClass`: done 2026-12-28 from Energy Star (see "EPA links" above)

**Similar-vehicles bug, fixed the same day:** the panel treated unknown values as "no", so a third of
its feature differences (821 of 2,407) had no data behind them. `js/similar.js` now compares only
known yes against known no.

## New model year out: rebase 45 models

Prices are leads from news coverage, not vendor-verified. Confirm each with the maker before writing.

- [x] **Audi Q6 e-tron**: done 2026-12-29, see "Audi Q6, SQ6 and e-tron GT" above
- [x] **Audi SQ6 e-tron**: done 2026-12-29, see "Audi Q6, SQ6 and e-tron GT" above
- [x] **Audi e-tron GT**: done 2026-12-29 (RS 2027, S 2026), see "Audi Q6, SQ6 and e-tron GT" above
- [x] **BMW i5** MY2026 → MY2027: done 2026-12-29, with the xDrive40 added (see "BMW i5 and i7 batch" above)
- [x] **BMW i7** MY2026 → MY2027: done 2026-12-29, 50 xDrive and 60 xDrive (see "BMW i5 and i7 batch" above)
- [x] **Cadillac Escalade IQ** MY2026 → MY2027: done 2026-12-28, three entries, plus three for the longer IQL (see "Second Cadillac batch" above)
- [x] **Cadillac Lyriq** MY2025 → MY2027: done 2026-12-28, eight entries (see "Cadillac batch" above)
- [x] **Cadillac Optiq** MY2025 → MY2027: done 2026-12-28, five entries (see "Cadillac batch" above)
- [x] **Cadillac Vistiq** MY2026 → MY2027: done 2026-12-28, three entries (see "Second Cadillac batch" above)
- [x] **Chevrolet Blazer EV** MY2026 → MY2027: done 2026-12-28, five trims (see "Chevy batch" above)
- [x] **Chevrolet Equinox EV** MY2026 → MY2027: done 2026-12-28, six trims (see "Chevy batch" above)
- [x] **Chevrolet Silverado EV** MY2026 → MY2027: done 2026-12-28, four trims; both 2026 trims retired (see "Silverado EV batch" above)
- [x] **Dodge Charger Daytona** MY2025 → MY2027: done 2026-12-28, four entries; R/T retired (see "Dodge and Fiat batch" above)
- [x] **Fiat 500e** MY2025 → MY2026: done 2026-12-28, two trims (see "Dodge and Fiat batch" above). The "NACS" noted here was wrong: it is still CCS1
- [ ] **Ford Mustang Mach-E** MY2026 → MY2027: on hold until Ford publishes 2027 EPA range and opens Build & Price ("early next year"). Facts so far are in "GV60 and Mach-E batch" above
- [x] **GMC Hummer EV Pickup** MY2025 → MY2027: done 2026-12-28, three entries (see "GMC batch" above)
- [x] **GMC Hummer EV SUV** MY2025 → MY2027: done 2026-12-28, two trims (see "GMC batch" above)
- [x] **GMC Sierra EV** MY2026 → MY2027: done 2026-12-28, all six trims (see "GMC batch" above)
- [x] **Genesis GV60** MY2025 → MY2027: done 2026-12-28, RWD, AWD, Prestige AWD and Magma; Performance AWD retired (see "GV60 and Mach-E batch" above)
- [x] **Hyundai Ioniq 5** MY2026 → MY2027: done 2026-12-28, now all 8 trims (see "Ioniq 5 batch" above)
- [ ] **Hyundai Ioniq 5 N** MY2026 → MY2027: Hyundai calls it a carryover with no changes, but on 2026-12-28 its US site still sold the 2026 and gave no 2027 price. Rebase once it does
- [ ] **Hyundai Ioniq 9** MY2026 → MY2027: waiting on Hyundai's price sheet. As of 2026-12-28 only press reports, for S $58,955, Calligraphy $74,990 and Black Ink $75,490 (replaces Calligraphy Design). The 2026 is now complete, see "Ioniq 9 batch" above
- [x] **Kia EV6** MY2026 → MY2027: done 2026-12-28, now all 7 trims (see "Kia batch" above)
- [x] **Kia EV9** MY2026 → MY2027: done 2026-12-28, now all 5 trims (see "Kia batch" above)
- [x] **Lexus RZ** MY2026 → MY2027: done 2026-12-28, all 6 trims (see "Lexus batch" above)
- [x] **Lucid Air** MY2025 → MY2027: done 2026-12-28, all 4 trims (see "Lucid batch" above)
- [x] **Lucid Gravity** MY2026 → MY2027: done 2026-12-28, all 3 trims (see "Lucid batch" above)
- [x] **MINI Countryman Electric** MY2025 → MY2027: done 2026-12-28, both trims (see "MINI batch" above)
- [x] **Mercedes-Benz CLA** MY2026 → MY2027: done 2026-12-28, all 6 trims (see "Mercedes CLA and EQE SUV batch" above)
- [x] **Mercedes-Benz EQE SUV** MY2025 → MY2027: done 2026-12-28, all 4 trims; 500 4MATIC retired (see "Mercedes CLA and EQE SUV batch" above)
- [x] **Mercedes-Benz EQS SUV** MY2025 → MY2027: done 2026-12-28, all 6 trims; 450+ retired (see "Mercedes EQS batch" above)
- [x] **Mercedes-Benz EQS Sedan** MY2025 → MY2027: done 2026-12-28, all 9 trims (see "Mercedes EQS batch" above)
- [x] **Nissan Leaf** MY2026 → MY2027: done 2026-12-28, SV+ and Platinum+; S+ retired (see "Leaf batch" above)
- [x] **Porsche Cayenne Electric**: done 2026-12-30, three SUVs and three Coupes (see "Porsche Cayenne Electric" above)
- [x] **Porsche Macan Electric**: done 2026-12-29, all five trims (see "Porsche Macan and Taycan" above)
- [x] **Porsche Taycan**: done 2026-12-29, all eight trims (see "Porsche Macan and Taycan" above)
- [x] **Rivian R1S**: done 2026-12-29, see "Rivian R1S and R1T" above
- [x] **Rivian R1T**: done 2026-12-29, same section
- [x] **Subaru Solterra** MY2025 → MY2027: done 2026-12-28, now all 4 trims (see "Subaru batch" above)
- [x] **Subaru Uncharted** MY2026 → MY2027: done 2026-12-28, now all 3 trims (see "Subaru batch" above)
- [x] **Toyota bZ** MY2026 → MY2027: done 2026-12-28, now all 5 trims (see "Toyota batch" above)
- [x] **Toyota bZ Woodland** MY2026 → MY2027: done 2026-12-28, both trims (see "Toyota batch" above)
- [x] **VinFast VF8**: done 2026-12-30 (see "VinFast VF8 and VF9" above)
- [x] **VinFast VF9**: done 2026-12-30 (see "VinFast VF8 and VF9" above)
- [ ] **Volvo EX90** MY2026 → MY2027: EPA lists it (300 mi, 310 on 21s) but on 2026-12-29 Volvo had no 2027 prices and none in its
  inventory. The Single Motor goes away for 2027. The 2026s are corrected, see "Volvo EX90 and EX60" above

No newer year found, so current as held: Audi A6 e-tron, BMW iX3, Genesis Electrified GV70, Lexus ES, Rivian R2, Volvo EX60. (Tesla Model 3 and Model Y were here by mistake: both are now 2027s.)

## Watch: ending, paused or unclear

- [ ] **Chevrolet Bolt**: production reported to end 2027-01-15; GM will not confirm the date. Retire once it does
- [ ] **Tesla Cybertruck**: production due to run through the end of summer 2027 (Musk; first said mid-2027). Only the Cyberbeast can be ordered. At the next data check, retire the AWD if inventory is gone, and the Cyberbeast once orders close
- [ ] **Hyundai Kona Electric**: skipped MY2026 on 2025 stock. A 2027 return is reported, but EPA lists none yet
- [ ] **Jeep Wagoneer S**: rechecked 2026-12-30. jeep.com still sells the 2025 ("limited quantities"). No 2027 date found. Retire if stock runs out first
- [ ] **Volkswagen ID. Buzz**: US return slipped from 2027 to 2028, so nothing new is being shipped here. VW says it is coming back, so it stays for now
- [x] **Jeep Recon**: at dealers, rechecked 2026-12-30 (see "Jeep Recon recheck" above)
- [ ] **Ford E-Transit**: the 2027 is on sale (2026-12-30). Ford says no successor, but gives no end date
- [x] **Mercedes-Benz G-Class**: done 2026-12-29, rebased to the 2027 G 580 Electric (see "Mercedes G-Class and GLC batch" above)

## New EVs to add

On sale in the US, or reported as arriving at dealers:

- [x] **Kia EV3** (2027): done 2026-12-28, all 7 trims (see "Kia batch" above)
- [x] **Subaru Trailseeker** (2027): done 2026-12-28, all 3 trims (see "Subaru batch" above)
- [x] **Toyota C-HR** (2027): done 2026-12-28, both trims (see "Toyota batch" above)
- [x] **Lexus TZ** (2027), three-row: done 2026-12-28, all 3 trims (see "Lexus batch" above)
- [x] **Mercedes-Benz GLC Electric** (2027): done 2026-12-29, all 4 trims (see "Mercedes G-Class and GLC batch" above)
- [x] **Mercedes-Benz GLB Electric** (2027): done 2026-12-30, all 6 versions (see "Mercedes GLB Electric" above)
- [x] **Mitsubishi Eclipse Sportback EV** (2027): added 2026-12-30 (see "Mitsubishi Eclipse Sportback EV" above)
- [x] **Genesis GV60 Magma** (2027): done 2026-12-28 with the GV60 rebase
- [x] **Volvo EX40**: not adding. Volvo's US site says it is no longer available new (2026-12-29)

Priced and orderable, deliveries about to start:

- [x] **Slate Truck** (2027): added 2026-12-30 on Slate's range estimate (see "Slate Truck" above)
- [x] **BMW i3** 50 xDrive (2027): added 2026-12-29 on BMW's range estimate (see "BMW i3, iX4 and iX5" above)
- [x] **BMW iX5** 60 xDrive (2027): added 2026-12-29 on BMW's range estimate
- [x] **BMW iX4** 50 xDrive (2027): added 2026-12-29 on BMW's range estimate
- [ ] **Hyundai Ioniq 6 N** (2027): 641 hp, 245 mi, spring 2027, limited numbers, no US price yet

Watch, don't add yet (supersedes the August watch list at the top of this file): Toyota Highlander EV and Subaru Getaway (both delayed),
VW ID. Tiguan, Volvo EX50, Ford Fathom, Lucid Cosmos, Jaguar Type 01, Scout Traveler/Terra, VinFast VF 7
(EPA-certified, no US price), Volvo ES90, Kia EV4 (on hold), Tesla Cybercab (invite-only).
Cancelled, stop watching: Acura RSX, Honda 0 Series, Sony Afeela. Polestar 5/6 won't come to the US.

## Found along the way

- **The September "EPA throttled us" diagnosis is unproven.** Today's failures looked identical but
  were a 503 maintenance page; `epa.mjs` threw the status away and guessed. It now prints the status.
  Still go slowly.
- [ ] Re-pull EPA's 2027 and 2028 menus when the site is back. Today's attempt failed and the
  September cache was restored.
- **`catalogId`**: 154, the highest issued, belonged to a retired i4, so "max in the file + 1" would
  have reused it. The next id is **323** (322 went to the Wagoneer S Limited, 155 to 169 went to the Kia batch, 170 to 175 to the Ioniq 5, 176 to 179 to the Ioniq 9, 180 to 185 to Subaru, 186 to 190 to Toyota, 191 to the Leaf, 192 to 198 to the Blazer and Equinox EVs, 199 to 202 to the Silverado EV, 203 to 212 to the Lyriq and Optiq, 213 to 217 to the Escalade IQ, IQL and Vistiq, 218 to 224 to the GMCs, 225 to 228 to the Charger Daytona and Fiat 500e, 229 to 231 to the GV60, 232 to 240 to the Lexus ES, RZ and TZ, 241 to 243 to the Lucids, 244 to the MINI Iconic, 245 to 251 to the Mercedes CLA and EQE SUV, 252 to 263 to the EQS SUV and Sedan, 264 to 267 to the GLC, 268 and 269 to the i5 xDrive40 and i7 50 xDrive, 270 to 272 to the BMW i3, iX4 and iX5, 273 to the R2 Premium RWD, 274 and 275 to the Model Y Premium RWD and Performance, 276 and 277 to the Model 3 Premiums, 278 to 282 to the Rivian R1S and R1T, 283 to 285 to the Volvo EX90, 286 to 300 to the Audis, 301 to 313 to the Porsches). The audit now flags reuse.
- [ ] Homebrew's icu4c update broke Node 17 on this Mac, so `npm run` fails locally. The GitHub
  deploy uses its own Node 20 and is unaffected.

# Cargo by row (2026-12-30)

Three-row cars now have three cargo figures: `thirdRowCubicFeet` (new), `rearCubicFeet` (now always behind the second row) and
`maxCubicFeet`. Before, `rearCubicFeet` was behind the third row on most three-row cars but behind the second on the Model Y,
EQS SUV and GLB. All 55 three-row trims were changed; two-row cars are untouched.

| Car | 3rd row up | Behind 2nd | All folded | Source for the new figure |
|---|---|---|---|---|
| Escalade IQ | 23.6 | 69.1 | 119.1 | cadillac.com/electric/escalade-iq/specs |
| Escalade IQL | 24.2 | 75.4 | 125.2 | same page |
| Vistiq | 15.2 | 43 | 80.2 | cadillac.com/electric/vistiq |
| Ioniq 9 | 21.9 | 46.7 | 86.9 | KBB and iSeeCars agree; Hyundai's US pages don't list cargo |
| EV9 | 20.2 | 43.5 | 81.7 | Kia, already in the notes |
| TZ | 13.8 | 47 | 91.5 | Lexus, already in the notes |
| Gravity | 21.3 | 56.2 | 111.9 | Lucid, already in the notes |
| EQS SUV | 6.9 | 23 | 74 | WardsAuto, April 2022 (195 L); The Drive says 6.8 |
| GLB | blank | 28.9 | 68.3 | mbusa.com's 28.9 is the five-seat car. 145 L abroad (CarExpert) |
| R1S | 17.6 | 48.6 | 90.7 | KBB and iSeeCars. Rivian lists only the other two |
| Model Y Premium AWD | 13.1 | 29 | 71.4 | Tesla's US manual. Seven-seat: 27.1 and 69.4 |
| Model Y L | 14.8 | 38 | 85.6 | Tesla's US manual |
| VF9 | 7.5 | 32.7 | blank | VinFast's sheet says only "seat up" and "seat down" |
| ID. Buzz | 18.6 | 75.5 | 145.5 | VW's spec sheet; 145.5 is with the third row removed |
| EX90 (seven-seat) | 13.6 | 37.3 | 75.4 | volvocars.com/us. Six-seat: 13.3, 36.9, 73.5 |

- **R1S**: 46.7 also turns up. It belongs to an older set (17.6 / 46.7 / 88.2); 48.6 goes with today's 90.7.
- **VF9**: 32.7 was listed as the maximum. That is far too small for a car this size with both rear rows folded.
- **R1S and R1T frunk**: 9.9 cu ft on all eight trims, not 11.1. Rivian's six 2027 pages (Premium, Performance and Quad of each) all say 9.9, in
  the storage carousel rather than the spec table. 11.1 is the first-generation figure, which reviews still repeat.

# Rear door style removed (2026-12-30)

`rearDoorStyle` is gone from the data and the site. It repeated `slidingDoors` and was less accurate: its "Sliding" matched only the ID. Buzz
and missed the E-Transit, whose side door slides but whose back doors are hinged. No car used the third value, "Suicide/Coach".
