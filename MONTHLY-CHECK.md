# Monthly data check

How to check that `data/evs.json` still matches what's on sale in the US. Written for someone, or an AI agent, starting with no context.

The aim is to catch four things: cars that have ended, new model years, new cars or trims, and changed prices or ranges. It isn't to
fill every blank. Most blanks have already been searched for.

## Start here

1. Read **"Open now"** at the top of [TODO.md](TODO.md). The rest of that file is a long log: search it for a car's name before researching
   that car, but don't read it all.
2. Read [data/SCHEMA.md](data/SCHEMA.md), at least "Rules for filling this out", "Estimated ranges" and "A record is one trim".
3. Run `git status` and `git pull`. If there are changes you didn't make, stop and ask the owner.
4. Run the two checks before touching anything, so you know what was already there:

   ```bash
   node scripts/check-site.mjs
   node scripts/audit-data.mjs
   ```

   `check-site` ends with "No problems." and prints a "To look at" list. `audit-data` ends with "No flags."

If `node` fails with a "Library not loaded" error (it did on the owner's Mac in December 2026), VS Code's copy works:
`ELECTRON_RUN_AS_NODE=1 "/Applications/Visual Studio Code.app/Contents/MacOS/Code" scripts/check-site.mjs`

## What to check, in order

1. **Dated items** in "Open now", and any on-sale date `check-site` says has passed. If the car is reaching customers, set `onSaleDate` to
   `null`, which displays as "Available now".
2. **Cars that might end**, also in "Open now". Retire a car when the US version is no longer made or allocated and it can't be ordered.
   Leftover dealer stock alone doesn't keep a car on the list, but the maker still selling it does.
3. **Cars waiting on the maker** for a 2027 price or range.
4. **Older model years**, from `check-site`. See whether the maker's US site has moved to the next one.
5. **News**, since the last check: new EVs for the US, cancellations, price changes. Compare with "New EVs to add" in TODO.md, which also
   lists cars to watch and cars not to add.
6. **Prices**, make by make. Open each model's page on the maker's US site and compare the price and trim list with ours. Prices change
   without news coverage, and none of our scripts can see that.
7. **EPA** (below).

Report what you found before making large changes. Then update in **small batches, fewer than five models at a time**.

## Sources

**The maker's US site comes first.** Each record's `links.manufacturerSpec` is the page that worked last time. Edmunds is the best second
source: its `/trims/` and `/features-specs/` pages list what's standard or optional. TrueCar and Edmunds also show whether dealers have cars.

If only an unofficial source has a fact, say so in TODO.md. If you can't confirm a new trim or model year with the maker, leave it out.

Things that have caught us out:

- **Destination fees.** `msrp` leaves them out. Jeep's site, Chevrolet's configurator, Edmunds' trims pages and TrueCar include them.
- **Canadian and European figures.** Trims, equipment and range differ. Porsche's range table lists a wagon sold only in Canada.
- **Battery size.** We want usable, not total. News stories mix them up.
- **Launch numbers.** Horsepower, range and clearance often change before a car goes on sale.
- **Made-up 2027 pages.** Many sites named after a brand plus "unveil", "new models" or "release date" invent specs.
- **Search summaries.** Open the page itself before using a number.
- **Pages with hidden parts.** Ford's specs are in collapsed sections. Porsche's open by adding `#technical-data-<code>` to the configure page.
  Jeep's specs page can come up empty, but its FAQ page has the numbers. Mercedes pop-ups may not open. Hyundai's spec
  tables are hidden until expanded, but `document.body.textContent` has them all. TODO.md has more under each make.

### EPA

fueleconomy.gov went down in mid-December 2026. Try it **once**:

```bash
curl -s -o /dev/null -m 20 -w '%{http_code}\n' https://www.fueleconomy.gov/ws/rest/vehicle/49093
```

**Still down:** use Energy Star, which copies the same records under the same ids. This lists 20 cars a page:

`https://www.energystar.gov/products/ev_chargers/electric-vehicles-and-hybrids/results?vehicle_type_filter=Electric+Vehicle&year_filter=2027&make_filter=Kia&page_number=0`

Look up the cars `check-site` lists under "No EPA link" and "Range is the maker's estimate". When one appears, match the drive, battery
and wheels, then fill in the link, range and size class and remove `estimated`.

**Back up:** set `FUELECONOMY_DOWN` to `false` in `js/fields.js`, so visitors get EPA's own pages again. Then try
`node scripts/fetch-epa.mjs --dry-run`.

**Go slowly either way.** Leave at least 2 seconds between requests, and stop if the answers come back empty.

## Making changes

- **Edit records as text.** `data/evs.json` is formatted by hand, so don't load and re-save the whole file. For one value, use
  `scripts/set-spec.mjs`. For a whole record, replace only that block.
- **New model year:** update the existing record, including the year in its `id`, and keep its `catalogId`. Recheck every field; don't
  assume last year's values hold.
- **New trim or car:** use the "Next catalogId" that `check-site` prints. Never reuse one, even from a retired car. Leave `url` as `""`.
- **Retired car:** remove its record and add an entry to `scripts/retired.json` with the reason and a source.
- **Every record you check:** update `lastVerifiedDate`, even if nothing changed.
- **Totals:** update the trim, model and make counts in README.md.

Rules that are easy to get wrong:

- `null` means we don't know. Never guess. `0` is a real answer: `towCapacityLbs: 0` means no US tow rating.
- `leatherAvailable` and `ventilatedAvailable` are true if the feature can be had at all, even as an option.
- `heatedSteeringWheel`, `heatedRearSeats`, `wirelessPhoneCharging` and `adaptiveCruiseControl` are true only if **standard** on that trim.
- Synthetic leather isn't leather.
- `vehicleToLoad` is true if the car can power outside devices, including through an optional outlet or adapter.
- `nacsAdapter` means a **DC fast-charging** adapter, and only goes on cars with a CCS port.
- `superchargerAccess` is separate. It needs the maker's agreement with Tesla, not just a plug that fits.
- `handsFreeDriving` is only for systems that let you take your hands off the wheel.
- Three-row cars need three cargo figures: behind the third row, behind the second, and all rear seats folded. A maker's single "rear
  cargo" number is usually the first. See "Cargo by row" in [data/SCHEMA.md](data/SCHEMA.md).
- Price and range describe the standard wheels. Wheels, roofs and paint are options, not trims.

**Visitors read `notes`.** Use plain words about the car: what's standard, what's optional, what we couldn't confirm. Research details belong in
TODO.md.

## Before you finish

```bash
node scripts/sync-urls.mjs
node scripts/prerender.mjs
node scripts/audit-data.mjs
node scripts/check-site.mjs --pages
git diff --stat
```

- `audit-data` should say "No flags." If a flag turns out to be correct, record why in `scripts/audit-cleared.json`.
- `check-site` should say "No problems." With `--pages` it prints every landing page's intro. Read them for anything that now sounds wrong.
- Serve `dist/` locally and open a page you changed: `python3 -m http.server 8770 --directory dist`
- Update "Open now" in TODO.md, and add a short dated section on what changed and where it came from.
- Report to the owner in plain language: what changed, what you couldn't confirm and what's still waiting.
- **Ask before committing or pushing.** A push to `main` puts the site live within minutes. Afterwards, check that a changed page loads.

## Don't

- Don't add plug-in hybrids or range-extended cars. The site is battery-electric only.
- Don't bring back things already decided against: safety ratings, top speed on the site, cupholders and USB ports, expiration dates on
  cars, or grouping trims by model.
- Don't work around a site that blocks automated visits or shows a "prove you're human" check. Use another source.
- Don't download files or sign in anywhere without asking the owner. View PDFs in the browser.
- Don't put the owner's name, email or other personal details in web requests, or in this repo, which is public.
- Don't spend long on one blank. If two or three searches find nothing, leave it `null` and move on.
