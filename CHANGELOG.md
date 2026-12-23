# Changelog — Oil, Visualized

Every change to the site that a reader could notice, plus the structural ones
they can't. Newest first.

**Why this file exists.** `ROADMAP.md` is forward-looking — what's live, what's
next, and the six-tier plan. This file is backward-looking — what changed, when,
and in which file. Keeping them apart stops the roadmap from silting up with
patch notes, and stops "what did we do to the toolbar?" from being a question you
answer by reading a plan.

## How to read an entry

The site has **no single version number.** Each page versions independently,
because they ship independently:

| Stream | Versioned in | Footer stamp reads |
|---|---|---|
| `index.html` | header comment + `<meta name="version">` + footer line | `v2.0.0 · updated …` |
| `glossary.html` | same three places | `Dictionary v2.0.0 · updated …` |
| `regulators/*.html` | same three places; the pages move together on a minor, and a single page can take its own patches (Montana once ran to 1.2.4 while the rest sat at 1.2.0) | `Where to look it up v2.0.0 · updated …` |

So entries are grouped by **date**, and each names the page versions it moved and
the files it touched. Stylesheets and scripts (`css/`, `js/`) carry no version of
their own — they're stamped by whichever page version shipped with them.

**Scheme:** *patch* for fixes and copy edits · *minor* for a new concept, tab, or
section · *major* for a structural overhaul.

**Categories** follow [Keep a Changelog v2.0.0](https://keepachangelog.com/en/2.0.0/):
Added, Changed, Deprecated, Removed, Fixed, Security. Only those six — use the ones
that apply and skip the rest. Anything that isn't a change type goes in a **Notes**
paragraph outside the lists. When torn between Fixed and Changed, ask whether the
old behavior was a bug: if yes, Fixed; if it worked as intended and now works
differently, Changed.

---

## Unreleased

Nothing staged.

---

## 2026-12-23: State pages checked against statutes and agency sites

`regulators/` 2.0.0 → **2.0.1** (patch) on the hub, Louisiana, Oklahoma, Colorado,
Pennsylvania, West Virginia and Wyoming
Files: those seven pages · `ROADMAP.md` · `CHANGELOG.md`

**Fixed**

- Louisiana: the Office of Conservation is now part of the Department of Conservation
  and Energy (Act 458 of 2025, effective October 1, 2025), and the Commissioner's powers
  belong to its secretary. Name, site link and wording updated. The ten-year rule now
  mentions the exception for government-owned land, and that North Dakota and Ohio have
  twenty-year dormant mineral laws.
- Oklahoma: a pooling order lists the owners being pooled, not every owner in the unit.
- Colorado: one rename (2023), not two. Added the 45% threshold for pooling.
- Pennsylvania: state law guarantees a one-eighth royalty, so the lease is not the only
  thing that governs pay. The 1961 law reaches wells deeper than both the Onondaga and
  3,800 feet, which can include the Utica.
- West Virginia: unit applications are filed with the Oil and Gas Conservation Commission.
- Wyoming: removed the claim that it is the only state with a guide for mineral owners.

---

## 2026-12-23: Legal wording checked against the sources

`index.html` 2.0.0 → **2.0.1** · `regulators/ohio.html` 2.0.0 → **2.0.1** ·
`regulators/montana.html` 2.0.0 → **2.0.1** (patch)
Files: `index.html` · `js/app.js` · `regulators/ohio.html` · `regulators/montana.html` ·
`ROADMAP.md` · `CHANGELOG.md`

**Fixed**

- Allocation wells: the page treated the Austin court's 2023 *Opiela* opinion as
  guidance on the books. The Texas Supreme Court vacated that judgment on January 31,
  2025, when the case settled. Springer Ranch is now described as reading the owners'
  own agreement.
- Suspense and bankruptcy: the royalty owner's automatic lien is in Property Code
  chapter 67 (since September 1, 2021), not the Business and Commerce Code.
- BlueStone v. Randle: the costs that couldn't be deducted were the ones between the
  well and the sale. The page said "downstream of the sale."
- City of Crowley: the royalty was valued at the wellhead; "wellhead point of sale"
  was wrong. Merriman: the land that didn't count was held on short-term leases.
- Ohio: unitization takes consent from owners of at least 65% of the land area
  (R.C. 1509.28), not more than 65% of the mineral rights.
- Montana: monthly statements go to any refusing owner (82-11-202(2)(d)); the $5
  address filing is for land in a trust proceeding (82-1-306); the 8.5% secondary
  recovery rate applies only when oil averages under $54 (15-36-304(6)(c)).

---

## 2026-12-23: Redesign, rewrite, and scroll motion

`index.html` 1.11.0 → **2.0.0** · `glossary.html` 1.4.0 → **2.0.0** ·
`regulators/*.html` 1.3.0 → **2.0.0** (major)
Files: all four stylesheets · `js/motion.js` (new) · `js/app.js` · `js/glossary.js` ·
`js/regulators.js` · `index.html` · `glossary.html` · all 12 `regulators/*.html` ·
`favicon.svg` · `sitemap.xml` · `ROADMAP.md` · `CHANGELOG.md`

**Added**

- `js/motion.js`, loaded last on every page. Sections and cards rise in as they
  arrive, bars pour in from the left, table rows slide in one after another, and
  timelines fill in as you read down them. A thin bar under the header shows how
  far down the page you are.
- A scroll scene at the top of Concept 01. The ground comes apart as you scroll:
  the surface lifts off the minerals, the minerals split into the West 80 and East
  80, then it closes back up and a well gets drilled. At night (dark mode) the sun
  is a moon.
- A production ranking on the regulator hub that starts alphabetical and sorts
  itself when you reach it. Same EIA figures the state cards already carried. The
  tile map also puts itself together on arrival.
- An "Up next" card at the foot of each concept that opens the next one.

**Changed**

- New palette in `css/base.css`: pale sky page, white cards, honey topsoil, deep
  blue minerals, with apricot and teal for the two owners. Dark mode is the same
  land at night. Every inline SVG color was swapped to match, along with the
  dark-mode selectors that remap them.
- New type: Nunito for headings, Nunito Sans for text and labels. JetBrains Mono is
  now only for figures. Most of the small all-caps labels are sentence case and
  bigger.
- Cards have soft shadows and round corners in place of outlines and colored left
  borders. The graph-paper backgrounds are gone.
- Copy rewritten on every page to be plainer and shorter. No em dashes left in
  anything a reader sees. Several headlines changed. Figures, statutes, case cites,
  form numbers and clause numbers did not.
- "The point that trips everyone up" is now "A common mix-up."

**Fixed**

- Concept 02, step 1 drew a line down the middle of what it called one tract.
- Lease timeline dots sat a few pixels off their line.
- The dictionary's toolbar was inset twice, so it didn't line up with the cards.
- The "Redflag" filter now reads "Red flags."

**Notes.** All motion is off when the device asks for reduced motion, and with
JavaScript off the scroll scene is a still picture with its captions listed below.

---

## 2026-12-14 — Dark mode

`index.html` 1.10.1 → **1.11.0** · `glossary.html` 1.3.3 → **1.4.0** ·
`regulators/*.html` 1.2.1 → **1.3.0** (`montana.html` 1.2.5 → **1.3.0**) (minor)
Files: `css/base.css` · `css/concepts.css` · `css/glossary.css` ·
`css/regulators.css` · `index.html` · `glossary.html` · all 12 `regulators/*.html` ·
`CHANGELOG.md`

**Added**

- Dark mode on every page, following the device: when the phone, tablet or computer
  is set to dark (or switches at sunset on Automatic), the site turns dark too.
  There's no toggle. The browser's `prefers-color-scheme` setting drives it.
- A dark palette in `css/base.css` that keeps the strata identity: warm near-black
  paper, cream ink, and copper, teal, red and ochre lifted so they read on a dark
  ground.
- A dark-mode block at the end of `css/base.css` that recolors the inline SVG
  diagrams (all of `index.html` and the regulator tile map). It matches the
  `fill=""` / `stroke=""` attributes, including the ones `js/app.js` sets at run
  time, so the markup and scripts didn't change.
- `color-scheme` and `theme-color` meta tags in every page head, so the first
  paint is already dark (no white flash) and Safari tints its toolbar to match.

**Changed**

- Hard-coded colors in the four stylesheets now use tokens. The new tokens are
  `--ink-2`, `--ink-3`, `--ink-def`, `--ink-row`, `--on-accent`, `--big`,
  `--sheet`, `--sheet-2`, `--sev-bg`, `--adv-bg`, `--mineral-deep`, `--grid`,
  `--grid-soft` and `--tick`. Their light values are the old hex values, so light
  mode is pixel-identical: all 21 page and tab screenshots match the previous build
  exactly.

**Notes**

Adding a diagram: if it's drawn with the existing palette hexes, dark mode picks it
up automatically. A new pale tint, or dark text on a pale tint, needs a line in the
"DARK MODE · INLINE SVG" block of `css/base.css`.

---

## 2026-12-11 — Google Analytics 4 tag

`index.html` 1.10.0 → **1.10.1** · `glossary.html` 1.3.2 → **1.3.3** ·
`regulators/*.html` 1.2.0 → **1.2.1** (`montana.html` 1.2.4 → **1.2.5**) (patch)
Files: `index.html` · `glossary.html` · all 12 `regulators/*.html` · `CHANGELOG.md`

**Added**

- Google Analytics 4 tag (measurement ID `G-55BTKL1YKB`) in the head of every page.
  It loads only when the hostname is `visualizedoil.com`, so opening a file off disk
  or a local preview never counts as a visit.
- A line in every footer, above the version stamp: "This site counts visits with
  Google Analytics, which sets cookies, and Cloudflare Web Analytics, which does
  not."

**Notes**

Cloudflare Web Analytics stays in place. The two run side by side: Cloudflare is
cookieless and counts page views; GA4 adds engagement time, events and a link to
Search Console. Page bodies are unchanged apart from the footer line.

---

## 2026-11-25 — Surface use: three real-case figures

`index.html` 1.9.2 → **1.10.0** (minor)
Files: `index.html` · `css/concepts.css` · `js/app.js` · `ROADMAP.md` · `CHANGELOG.md`

**Added**

- **"How tall is too tall?"** after the stepper: the facts of *Getty* drawn to one
  scale. One drawing holds all four pumping units under a single 7-foot pivot-pipe
  line: Getty's 34- and 17-foot beam pumps (red, pipe blocked), the second
  operator's hydraulic pump under 7 feet, and the third operator's beam pump sunk
  in a concrete cellar (teal, pipe passes). Numbered caption cards underneath give
  height, verdict and the cost testimony. Then the airspace holding in a sentence.
- **"Why the rancher lost"** after the two-field ledger: *Merriman*'s 40 acres as a
  sketch (house, barn, pens, fenced well pad, leased land beside it) with a two-way
  toggle. *He showed*: the pad cuts off the pens. *He had to show*: open ground on
  the same tract marked "pens here?", and the leased land greyed out as
  "doesn't count."
- **"The deed decides first"** after the case table: *Coyote Lake*'s ranch with a
  *Deed settles / Left open* toggle. Settled: the City's existing wells and a
  quarter-mile no-drill circle around each windmill, with the deed's terms listed
  beside. Left open: new well sites, mowed paths and an overhead power line, ending
  on "the deed is silent here → the accommodation doctrine applies." A paragraph
  below notes the injunction was too broad and three justices would have left well
  locations to the deed.
- **`initAcFigures()`** in `js/app.js`, one guarded helper driving both toggles.

**Notes**

Every fact in the three figures comes from the opinions themselves. Positions on
the Merriman and Coyote Lake sketches are illustrative and labelled so; the Getty
heights are to scale except the cellar depth, which is labelled illustrative.
Checked at iPhone 13 and 1280px desktop: no horizontal scroll, no script errors.

---

## 2026-11-25 — Surface use: verified against the full opinions

`index.html` 1.9.1 → **1.9.2** (patch)
Files: `index.html` · `js/app.js` · `ROADMAP.md` · `CHANGELOG.md`

Source: full text of *Getty*, *Haupt*, *Merriman* and *Coyote Lake Ranch*,
supplied by the author. Pin cites are in `ROADMAP.md`'s case-law note.

**Fixed**

- **The operator's alternative no longer has to be "on the lease."** None of the
  four opinions says that. Test 3 in the stepper, the ledger and the note under
  the stepper now use the test's own words: a reasonable, customary,
  industry-accepted alternative.
- **Getty's outcome.** The table said the court "ruled for the surface owner." It
  affirmed the court of civil appeals, which sent the case back for a new trial.
- **Test 2's rejected alternatives.** "Flood the field" wasn't in the case. The
  plat and caption now use what the Getty witnesses actually rejected: hand-moved
  pipe (labor too scarce) and a reversible sprinkler (had to be watched day and
  night).

**Changed**

- **Getty row** gives the real facts: a center pivot riding seven feet up, four of
  its six circles knocked out by 17- and 34-foot pumps, and two other operators on
  the same farm already using cellars and hydraulic pumps.
- **Merriman row** adds that he never explained why his pens couldn't be rebuilt
  elsewhere on his 40 acres.
- **"Water" dropped** from the examples of unpaid reasonable use. It's true under
  a case the page doesn't cite, so it came out rather than go unsupported.

**Added**

- ***Tarrant County WCID No. One v. Haupt*** (1993) in the case table: the
  doctrine applies when a government owns the surface.

---

## 2026-11-25 — Surface use: case details checked

`index.html` 1.9.0 → **1.9.1** (patch)
Files: `index.html` · `js/app.js` · `ROADMAP.md` · `CHANGELOG.md`

**Fixed**

- **Merriman was described wrongly.** The case table said a rancher lost because
  he "could work cattle elsewhere," and the cattle column said pens "can be built
  somewhere else on the ranch." The court limited the alternatives question to the
  tract the surface owner owns, and held that interference, inconvenience and added
  cost don't prove there's no reasonable alternative. Case table, ledger column and
  the stepper's Test 2 caption now say that.

**Changed**

- **Getty row** now gives the facts as reported: pumping units 17 and 34 feet tall,
  hydraulic units under seven feet used by other operators on the same tract,
  cellars as the other option, judgment for the surface owner. It no longer calls
  the irrigation system a "rolling sprinkler," since sources describe it
  inconsistently.
- **Coyote Lake row** adds that the doctrine applies only where the deed is silent.

**Notes**

Checked against published summaries and quoted excerpts, not the full opinions,
which couldn't be opened from the build session. Details and the one remaining
weak point (alternatives "on the lease") are in `ROADMAP.md`'s case-law note.

---

## 2026-11-25 — Surface use: a new Concept 05, and Tier 1 is complete

`index.html` 1.8.2 → **1.9.0** (minor)
`glossary.html` 1.3.1 → **1.3.2** (patch)
Files: `index.html` · `css/concepts.css` · `js/app.js` · `glossary.html` ·
`js/glossary.js` · `sitemap.xml` · `ROADMAP.md` · `README.md` · `CHANGELOG.md`

**Added**

- **Concept 05, "Surface use."** The last Tier 1 tab, on the accommodation
  doctrine: the dominant estate may use the surface as reasonably necessary, but
  must use a reasonable alternative when its chosen method would wreck an
  existing surface use the owner can't work around. It sits after Measuring
  ownership and before The lease, so the operator is introduced lightly with a
  pointer forward to Concept 06.

  The example reuses Bob's 160 acres from Concept 01, now farmed under a
  center pivot. A four-step stepper on one plan view: the operator stakes a well
  inside the circle; Test 1 (an existing use is substantially impaired — the arm
  can't pass); Test 2 (the surface owner has no reasonable alternative); Test 3
  (the operator has a customary alternative on the lease — a corner pad, which a
  pivot never reaches). A three-line checklist beside the plat fills in as the
  steps advance and ends on "the operator must accommodate."

  A two-column ledger runs the same test on cattle pens, which fail at Test 2
  because they can be rebuilt elsewhere. A case table names *Getty Oil Co. v.
  Jones* (1971), *Merriman v. XTO Energy* (2013) and *Coyote Lake Ranch v. City
  of Lubbock* (2016), years only. The callout: reasonable surface use is unpaid
  in Texas by default, and Texas has no general surface damage statute, unlike
  Oklahoma and North Dakota.

- **`initAccommodation()` in `js/app.js`,** a guarded module like the others.
- **The `.ac-*` block in `css/concepts.css`.** The tab reuses the `.dil` shell
  and the `.tl-*` stepper chrome from Concepts 06 and 14; new are the plat
  layout, the test checklist and the verdict chip.
- **Dictionary see-links to Concept 05** on clauses 75 (surface use
  restrictions, which pointed at Concept 01), 78 (surface damages), 79 (damage
  schedule), 81 (water consent) and 82 (off-lease use).

**Changed**

- **The concept ladder renumbered, 14 tabs to 15.** Concepts 01–04 hold; The
  lease and everything below shift one, 05–14 → 06–15. Tab and panel IDs are
  semantic and did not move, so every deep link still resolves. Moved: tab
  numerals, panel eyebrows, numbered cross-references in prose, panel banner
  comments, the `see:` labels in `js/glossary.js`, section comments in
  `css/concepts.css`, the JSON-LD `ItemList` (now fifteen items), and the tier
  tables in `ROADMAP.md` and `README.md`. Build-history comments at the top of
  `index.html` keep the numbers they were written with.
- **Concept 01's dominant-estate paragraph** now points forward to Concept 05.
- **The Roadmap tab** marks accommodation doctrine Live and says fifteen
  concepts.

**Fixed**

- The allocation-well readout in Concept 11 said the pooled unit "is Concept
  05." Pooling had been Concept 06 since 1.8.0 and the 1.8.0 renumber missed
  this string in `js/app.js`. Now reads Concept 07.

**Notes**

The three cases were written from working knowledge without the opinions
open; `ROADMAP.md`'s case-law note flags them for a read-through. Separately,
the regulator ad valorem check was started but changed no page copy. Findings
so far are under the follow-ups in `ROADMAP.md`.

---

## 2026-11-25 — Roadmap tab concept count; docs brought current

`index.html` 1.8.1 → **1.8.2** (patch)
Files: `index.html` · `CHANGELOG.md` · `ROADMAP.md`

**Fixed**

- **Roadmap tab lede** said "Thirteen concepts are live today." It has been
  fourteen since Concept 04 shipped in 1.8.0. Now reads "Fourteen."

**Notes**

Docs only, no reader-visible change: `ROADMAP.md` got the 14-tab table, the
current page versions, the 14-URL sitemap count, and Montana in the status and
reference-shelf tables, and accommodation doctrine is now marked Next to match
the Roadmap tab. The "How to read an entry" table above now shows current
footer stamps and says a single regulator page can take its own patches.

---

## 2026-11-06 — Montana: drilling permit rule confirmed

`regulators/montana.html` 1.2.3 → **1.2.4** (patch)
Files: `regulators/montana.html` · `CHANGELOG.md`

Source: current text of ARM 36.22.604, supplied by the author.

**Changed**

- Drilling permit life confirmed at **6 months** from issuance unless
  drilling starts. The rule is unamended since 1995 and has no extension;
  a lapsed permit needs a new application and fee. "Under review" tags
  removed from the Texas table and the deadlines table. The Board's April
  2026 interest in a one-year term stays in the note under the table.
- The sources note no longer refers to "Under review" items; the page has
  none left.

**Added**

- Deadline row and lookup-link note: a **written demand for a hearing** on a
  drilling permit must be filed within **10 days** after the permit notice
  is published, or the permit issues (ARM 36.22.604(1), 36.22.601).

---

## 2026-11-06 — Montana: updated from the ARM rule text

`regulators/montana.html` 1.2.2 → **1.2.3** (patch)
Files: `regulators/montana.html` · `CHANGELOG.md`

Source: the author supplied current copies of ARM 36.22.1242 and ARM
42.17.601 through 42.17.605.

**Fixed**

- **The privilege and license tax is 60% of the statutory rate** from April
  1, 2026 (ARM 36.22.1242(2), MAR 2025-230). The brief's 73.33% was wrong.
  The page never showed that figure; it now gives the 60% rule and repeats
  that the royalty owner's total stays 14.8%.
- **Small-payment waiver is $166 a month** (ARM 42.17.603(12)), not "per
  period".

**Added**

- What withholding covers: royalty, ORRI, production payments, advance
  royalties; take-in-kind owners remit themselves (42.17.601).
- Small-producer exception details: three-prior-year average, Department
  notice by September 15, no exception for non-producer payors, oil and gas
  withheld together if either crosses the line (42.17.601(2), 603(1), (3), (5)).
- Exempt-organization letter steps, including the Department's 30-day
  accept/deny notice and the parallel letter for publicly traded partnerships
  (42.17.603(9), (10)). Replaces the earlier "sworn form vs. letter" hedge.
- When a producer sells, the buyer becomes the remitter (42.17.603(4)); also
  added to the glossary.
- How to claim the credit: individual or corporate return with the 1099
  attached, K-1 owners, estates, trusts and beneficiaries (42.17.602).
  Production tax cannot be claimed as withholding (602(1)(i)), noted under
  the waterfall.
- Every payor furnishes a 1099-MISC (or 1042-S) by January 31, even if it is
  exempt from withholding (42.17.605).
- Deadline rows: Department decision on an exemption letter (30 days); Form
  1099-MISC from each payor (January 31). Production report row now names
  Form 6.
- The 6% note now says the rules' own text (last amended 2024) still says 6%.

---

## 2026-11-06 — Montana: last two open items closed

`regulators/montana.html` 1.2.1 → **1.2.2** (patch)
Files: `regulators/montana.html` · `CHANGELOG.md`

**Fixed**

- **0.3% component.** MCA 15-36-304(7) adjusts every production tax rate to
  *include* the 0.3% Board privilege and license tax and resource
  distribution account tax. Royalty owners pay a flat 14.8%; the April 1,
  2026 rule change (ARM 36.22.1242) only re-splits the 0.3%. "Under review"
  tag removed.
- **Residents and withholding.** MCA 15-30-2538 reaches "each royalty
  payment made to a royalty owner," and 15-30-2537 defines royalty owner
  with no residency limit. DOR's live page applies it to any payment from
  Montana property. The page now says residents are withheld on too. Tag
  removed.

**Changed**

- The 6% note now explains that the statute said 6% until the 2025
  amendment (Ch. 545, L. 2025), and that DOR's own web page still says 6%.
- Exclusion list gains "the remitter itself" and the 3-year rolling
  average for small payors (15-30-2539).
- Exempt-organization callout notes the statute's sworn report on a DOR
  form (15-30-2539(2)(d)) alongside the rule's letterhead letter.

**Notes**

The only remaining "Under review" tag is the drilling permit life (6 months
under ARM 36.22.604; the Board is weighing one year). rules.mt.gov was not
reachable from this session, so ARM 36.22.1242 and 42.17.603 were not
re-read directly.

---

## 2026-11-06 — Montana open items researched

`regulators/montana.html` 1.2.0 → **1.2.1** (patch)
Files: `regulators/montana.html` · `CHANGELOG.md`

**Fixed**

- *Bluebird Energy* cite filled in: **2024 MT 10** (DA 23-0280, Jan. 23,
  2024). "Cite pending" tag removed.
- *Wicklund v. Sundheim* reporter cites added: 383 Mont. 1, 367 P.3d 403.

**Changed**

- Drilling permit life note: the Board concluded at its April 8, 2026
  business meeting that a one-year permit made sense and directed staff to
  develop a policy or rule. No adopted change found, so 6 months stands
  (still tagged "Under review").
- Withholding: the page now says the statute lists no residency exemption,
  so residents should not assume they are exempt. Practice stays "Under
  review".
- Sources note: a cursory search found no 2025 change to the royalty
  payment or pooling statutes; there was no regular session in 2026.

**Notes**

Still open: the 0.3% Board / resource-account split under ARM 36.22.1242
(MAR 2025-230 adopted December 19, 2025, effective April 1, 2026; the
reported percentages conflict), so the page still shows a flat 14.8%.

---

## 2026-11-06 — Montana: the first state beyond the ten

`regulators/*.html` 1.1.1 → **1.2.0** (minor, all twelve pages)
Files: `regulators/montana.html` (new) · `regulators/index.html` · the ten other
state pages (version stamp only) · `css/regulators.css` · `js/regulators.js` ·
`sitemap.xml` · `README.md` · `CHANGELOG.md`

**Added**

- **`regulators/montana.html`** — Montana Board of Oil and Gas Conservation.
  The first state page built as a full owner's guide rather than a
  one-document lookup, written for owners, heirs, landmen and trust officers
  who know Texas. Sections: at-a-glance facts; ten things to know (taxes
  first); an "If you know Texas" comparison table (stacks into cards on a
  phone); taxes, with an interactive check-stub waterfall (gross → 14.8%
  production tax → income tax withholding at 5.65% / 5.4% / exempt → net)
  and the working-interest vs. royalty rate table; the forced pooling flow,
  the 200% / 100% / 1/8 penalty strip and a *Phoenix Capital* (2024 MT 89)
  case box; the payment timeline (120 days, then 60 oil / 90 gas), interest,
  stub, division order and unclaimed-money rules; leases, title and surface;
  a deadlines table; lookup links; glossary; sources. Every figure cited to
  MCA 2025, as of November 2026. Built only from the Montana Content Brief
  v2; items the brief marks VERIFY carry an "Under review" / "Cite pending"
  tag. No em-dashes on the page, per the brief.
- **Hub: "Beyond the ten" section** with a Montana card, after the ten
  state cards. The MT map tile is now a link (dashed ochre, "+" in the rank
  slot) with its own legend entry. JSON-LD ItemList gains Montana as item 11.
- **API decoder** steps through Montana (25: Richland 083, Roosevelt 085,
  Sheridan 091).
- **`css/regulators.css`: "Deep state page components"** — contents strip,
  under-review tag, numbered cards, `.vs` comparison table, panel, waterfall,
  process flow, number strip, case box, payment timeline. Generic names so a
  later deep state page can reuse them.
- **`js/regulators.js`: `initWaterfall()`**, guarded like the other two
  modules.
- `sitemap.xml` lists `montana.html`.

**Notes**

Left out of the page on purpose: the 0.3% Board / resource-account split
(the stub may or may not show it, so the page shows a flat 14.8%), any
statement that Montana residents are exempt from withholding (the page says
out-of-state owners should expect it), and the brief's internal open-items
table. The ten other state pages changed only in their version stamps.

---

## 2026-11-02 — Search snippets: titles, descriptions, share cards, clause terms

`index.html` 1.8.0 → **1.8.1** (patch)
`glossary.html` 1.3.0 → **1.3.1** (patch)
`regulators/*.html` 1.1.0 → **1.1.1** (patch, all eleven pages)
Files: `index.html` · `glossary.html` · `js/glossary.js` · `regulators/index.html` ·
`regulators/texas.html` · `regulators/pennsylvania.html` · `regulators/new-mexico.html` ·
`regulators/louisiana.html` · `regulators/oklahoma.html` · `regulators/north-dakota.html` ·
`regulators/west-virginia.html` · `regulators/colorado.html` · `regulators/ohio.html` ·
`regulators/wyoming.html` · `sitemap.xml` · `CHANGELOG.md`

**Changed**

- **Every `<title>` rewritten to lead with the search term**, not the brand
  or the agency's full legal name. The hub's title was 123 characters and the
  state pages ran 88–108; Google cuts off at about 60, so the part that
  survived was "Texas — Railroad Commission of Texas | Where a mi…". Now:
  `index.html` "Texas Mineral Rights & Royalties Explained", `glossary.html`
  "Oil and Gas Lease Clauses Explained", hub "Oil and Gas Regulators by
  State", and each state "<Agency> Lookup for Mineral Owners" (Oklahoma drops
  the last three words to fit; Louisiana leads with SONRIS, the database
  name people actually search). All end "| Oil, Visualized". Lengths 49–69;
  the four over 60 lose only the brand suffix to truncation.
- **Meta descriptions rewritten on `index.html`, `glossary.html` and the
  hub** to 140–160 characters. They were 125 (and opened with the brand),
  218 and 242. The ten state descriptions were already in range and are
  unchanged.
- JSON-LD `WebPage` / `CollectionPage` `name` (and `description` where it
  changed) updated on all thirteen pages to match the new head tags, and
  `dateModified` moved to today.

**Fixed**

- **No Open Graph or Twitter card tags anywhere on the site.** All thirteen
  pages now carry `og:type`, `og:site_name`, `og:locale`, `og:title`,
  `og:description`, `og:url` (the canonical URL) and `twitter:card` =
  `summary` with matching title and description. No `og:image` yet — none
  exists. When a 1200×630 share image is made, add `og:image` and
  `twitter:image` and switch the card to `summary_large_image`.
- **The dictionary's DefinedTermSet held no terms.** `js/glossary.js` now
  appends a second JSON-LD block at runtime: one `DefinedTerm` per clause
  (140), each with `name`, `description` (the plain-English definition),
  `url` pointing at its own `#clause-N` card, and `inDefinedTermSet`
  referencing the static set by `@id`. Built from the same `CLAUSES` array
  that renders the cards, so it cannot drift and adds no bytes to the HTML.
- `glossary.html` dates had drifted: the header comment said 2026-07-27 and
  the JSON-LD `dateModified` said 2026-07-26 against a 2026-08-16 release.
  All dates now agree.

**Notes.** This reverses two earlier calls recorded in the 2026-07-27 entry
below. The `twitter:` tags were declined then and `og:` was held for an
image; both now ship without one, because a text-only card still beats the
scraped fallback. The DefinedTerms were skipped then to avoid copying about
80 KB into the HTML; building them in the browser avoids that. That entry's
larger point still stands: the clause *text* is only in the served HTML
after JavaScript runs, and structured data doesn't change that. Google has
no rich result for `DefinedTermSet`, so check the terms with the Schema
Markup Validator rather than the Rich Results Test. `sitemap.xml` `lastmod`
is now 2026-11-02 for all thirteen URLs. Page bodies are unchanged.

---

## 2026-08-16 — Measuring ownership: a new Concept 04, and the ladder renumbered

`index.html` 1.7.0 → **1.8.0** (minor)
`glossary.html` 1.2.0 → **1.3.0** (minor)
Files: `index.html` · `css/concepts.css` · `js/app.js` · `glossary.html` ·
`js/glossary.js` · `sitemap.xml` · `ROADMAP.md` · `README.md`

**Added**

- **Concept 04, "Measuring ownership."** A new Tier 1 tab sitting between
  Fractional interests and The lease, on the three things the word *acre*
  means: **gross acres** (what the survey says), **net mineral acres** (what
  the deed leaves you), and **net royalty acres** (what the lease makes of
  them). It existed nowhere on the site before. Net mineral acres appeared as
  a single glossary card inside Concept 03 and were then spent as a rate base
  by two later tabs; royalty acres were absent entirely, including from the
  clause dictionary.

  It sits ahead of the lease deliberately. Concept 05 already paid a bonus per
  net mineral acre without the reader having been taught to compute one.

  One example runs the whole tab: a 640-acre section, an undivided 1/4 mineral
  interest, 160 net mineral acres. Three stages.

  *Stage 1 — where.* A NOT-THIS / THIS pair. On the left, a solid quarter
  section struck through: the quarter you could walk to, which nobody owns. On
  the right, the same section under a 256-dot field with 64 filled, one in
  four, evenly spread, plus a dashed box over any 40 acres showing 4 of 16.
  The ratio is real in the geometry rather than asserted in a caption.

  *Stage 2 — how much.* The same 64 dots gathered into a pile labelled 160.00
  net mineral acres. Deliberately not a bar: a 25%-filled bar reads as "the
  west 160 acres," which is the exact misconception Stage 1 just spent a
  figure killing. Gathering dots is unambiguously counting.

  *Stage 3 — restated.* The interactive one, on a royalty slider running
  1/8 · 1/6 · 3/16 · 1/5 · 1/4 across two figures. Figure A cuts one mineral
  acre into the eight royalty acres it contains and fills the share the lease
  delivers; it can never reach 100%, because a full bar would be an 8/8
  royalty and no such lease exists. Figure B measures the same acre against
  the 1/8 yardstick on a track running 0 to 2.0 royalty acres, where a 1/4
  lease fills it exactly — visibly double the benchmark bar above it.

  The ledger closes on the money: the same "$1,000 an acre" is $160,000 read
  as mineral acres at every royalty rate, and $160,000 → $320,000 read as
  royalty acres across the same five rows, on ownership that never changed.
  The $1,000 is labelled in the prose as an arbitrary figure for arithmetic,
  not a market rate; the site publishes no per-acre prices.

- **Two clauses in the dictionary, 138 → 140.** `139 Gross acres` (Know this)
  and `140 Net royalty acres (NRA) / royalty acres` (Confirm), both in *The
  anatomy of a lease*. A dictionary that defined net mineral acres but not
  royalty acres was incomplete on its own terms. The NRA entry says plainly
  that the term is not fully standardised — the dominant convention restates
  against a 1/8 lease, while some buyers compute it from the division-order
  decimal times unit acreage, which is a different number on a pooled tract —
  and tells the reader to make anyone quoting a per-acre figure show the
  arithmetic.

- **`initOwnership()` in `js/app.js`,** following the existing guarded-module
  pattern: it returns early when its markup is absent, so nothing else on the
  page depends on it.

- **The `.own-*` block in `css/concepts.css`.** Small, because the tab reuses
  the existing generic shells — `.doi-stage` and its `.ds-*` children for the
  two static stages, and `.dil` / `.metric` / `.dil-readout` for the
  interactive one. Genuinely new: the eight-royalty-acre bar, the yardstick
  track, the three-number strip, and a three-across metric grid.

**Changed**

- **The concept ladder renumbered, 13 tabs to 14.** Concepts 01–03 hold;
  everything from The lease down shifts one:

  | Was | Now | Concept |
  |---|---|---|
  | 04 | **05** | The lease |
  | 05 | **06** | Pooling & dilution |
  | 06 | **07** | Your decimal (DOI) |
  | 07 | **08** | The royalty check |
  | 08 | **09** | The two taxes |
  | 09 | **10** | Allocation wells |
  | 10 | **11** | Post-production costs |
  | 11 | **12** | Holding the lease |
  | 12 | **13** | HBP monitoring |
  | 13 | **14** | The money trail |

  Tab and panel IDs are semantic (`t-lease`, `p-doi`) and did **not** move, so
  every deep link into the curriculum still resolves: `glossary.html`'s see-
  links, `regulators/index.html#t-tax`, and the eleven `#t-support` links from
  the regulator pages all point at IDs, not numbers. Nothing in `regulators/`
  needed to change, and its version stream did not move.

  What did move: the tab strip numerals, all fourteen panel eyebrows, 36
  numbered cross-references in prose (including two inside SVG `aria-label`
  text), the panel banner comments, the ten `see:` labels in `js/glossary.js`,
  the section comments in `css/concepts.css`, and the tier tables in
  `ROADMAP.md` and `README.md`.

- **Clause 12 (net mineral acres) now points at Concept 04** rather than
  Concept 03. Concept 03 introduces the fraction; Concept 04 is where the
  acre is actually measured.

- **The JSON-LD `ItemList`** grew to fourteen items and its positions were
  renumbered, with the list description moved from thirteen to fourteen
  concepts.

- **The Roadmap tab and `ROADMAP.md` Tier 1** both carry Measuring ownership
  as Live.

**Notes**

The header comment blocks in `index.html` and the entries below this one in
this file were written before the renumber and still use the old numbers. That
is deliberate. They are a record of what was true when they were written, not
a description of the file as it stands, and rewriting them would make the
history lie about itself. The mapping table above and the one in the 1.8.0
header comment are how you translate an old entry.

`sitemap.xml` advanced `lastmod` on `/` and `/glossary.html` only. The
regulator URLs were not touched because their pages were not.

One thing this build deliberately did **not** do: add curriculum links to the
regulator pages. `regulators/texas.html` has a natural hook — the P-16 Acreage
Designation paragraph, which is about the unit denominator — but the regulator
version stream moves all eleven pages together, and bumping ten untouched
pages to ship one anchor tag would make ten version stamps lie. That link is
worth doing as its own build.

---

## 2026-07-27 — Structured data, site-wide

`index.html` 1.6.2 → **1.7.0** (minor)
`glossary.html` 1.1.1 → **1.2.0** (minor)
`regulators/*.html` 1.0.3 → **1.1.0** (minor), all eleven pages
Files: all thirteen pages · `sitemap.xml`

**Added**

- **schema.org JSON-LD on all thirteen pages.** One block per page in the
  `<head>`, immediately after the canonical link. Nothing renders; nothing on
  screen changes. This is the machine-readable statement of what each page is
  *about*, so a search engine reads it rather than inferring it from prose.

  Four different shapes, because four different kinds of page:

  | Page | Primary type | What it declares |
  |---|---|---|
  | Ten state pages | `GovernmentOrganization` | the agency, its official URL, alternate names it is known by, the state it serves |
  | `regulators/index.html` | `CollectionPage` + `ItemList` | that it is a hub listing the ten state pages, in order |
  | `index.html` | `WebPage` + `LearningResource` | a free beginner interactive tutorial, the thirteen concepts as an ordered list, the ten subjects it teaches |
  | `glossary.html` | `DefinedTermSet` | a dictionary of 138 clause types, split into its ten categories |

  Every page also carries `WebPage`, a `BreadcrumbList` matching the visible
  breadcrumb, and shared `WebSite` / `Organization` (HydroThorpe LLC) /
  `Person` (George Tharp, JD) nodes referenced by `@id`. Each page's
  `dateModified` is read from its own `<meta name="last-updated">`, so the two
  can't drift.

- `sitemap.xml` — all thirteen `<lastmod>` values moved from 2026-07-24 to
  2026-07-27, which had gone stale across the last three builds.

**Notes**

**No `og:` or `twitter:` tags.** `twitter:` was declined outright. `og:` was
deferred, not forgotten: Open Graph wants an `og:image` for the preview card, and
there isn't one yet. Shipping `og:` tags without an image produces a worse card
than shipping nothing, because some clients render an empty image frame. That is
a design decision — what the share card should actually look like — not a markup
one, so it waits for the image.

**Why minor and not patch.** Nothing was broken and no copy changed, so this
isn't Fixed. But it is a new capability shipping site-wide rather than a copy
edit, which is what the *minor* step is for. All three version streams moved
together for once, which will not usually be true.

**The 138 clauses are not enumerated.** The obvious next move on `glossary.html`
is a `DefinedTerm` node per clause, so search engines can understand each one
individually rather than knowing only that a dictionary exists. It was not done,
for two reasons. First, the clause text lives in `js/glossary.js` and is rendered
at runtime; enumerating it in JSON-LD would duplicate roughly 80 KB of content
into the HTML, tripling the page to save a crawler some work. Second, and more to
the point, the real constraint is that **the dictionary's content is not in the
served HTML at all** — it is built by JavaScript. Google generally executes JS
before indexing, but "generally" is carrying weight there. Structured data does
not fix that; only server-rendering the clause list would. Worth a proper look
before more effort goes into the glossary's markup.

**Size.** Raw bytes across the thirteen pages grew 13.8%, from 417 KB to 474 KB.
What a visitor actually downloads grew **9.9%** — 124 KB to 136 KB across the
whole site — because GitHub Pages gzips, and JSON-LD is repetitive text that
compresses hard. Per page that is about 900 bytes to 1.2 KB compressed. This is
more than the ~200 bytes estimated earlier in conversation; that estimate was for
a bare `GovernmentOrganization` node, and what shipped is a full linked graph
with breadcrumbs and site identity on every page.

Validation: lxml parse clean on all thirteen · every JSON-LD block parses as
strict JSON · exactly one block per page · no duplicate `@id` values within a
graph · every internal `@id` reference resolves inside its own graph · all three
version stamps moved on all thirteen pages · no stale version strings outside the
historical build notes · `sitemap.xml` parses and all 13 `<lastmod>` values agree.

---

## 2026-07-27 — Ten state pages, one meta description

`regulators/*.html` 1.0.2 → **1.0.3** (patch), all eleven pages
Files: all ten `regulators/<state>.html` · `regulators/index.html` (stamp only)

**Fixed**

- `regulators/texas.html` — the meta description said the Railroad Commission of
  Texas "differs from the Texas Railroad Commission." It differs from itself. The
  template that generated the ten descriptions ended in a fixed clause comparing
  the state to Texas, and nothing caught that Texas was in its own comparison set.
  The page body never had this bug — Texas is the only one of the ten with no
  "Not the same as the RRC" section, so the generator knew and the description
  didn't.

**Changed**

- All ten state pages — meta descriptions rewritten, one per state, none sharing
  a sentence. Every page previously carried the same string with the state and
  agency swapped in: *"… What it is, the one document a mineral owner should pull
  from it and how to get there, and how it differs from the Texas Railroad
  Commission."* Ten identical tails from a domain with no history reads as
  machine-generated, and a search engine is free to discard a description it
  doesn't trust and write its own from the page.

  Each description now leads with the thing that is actually different about that
  state — Oklahoma's pooling order naming every owner and last known address,
  Pennsylvania having no unit plat to pull at all, Louisiana's Commissioner
  drawing the unit rather than the lease, Ohio's unit boundaries published as a
  map layer, New Mexico's C-102. All ten land between 151 and 159 rendered
  characters. Highest pairwise similarity across the set is now 45%, against
  better than 90% before.

**Notes**

Page bodies were **not** touched, and worth recording why. The prompt for this
fix carried a claim that the ten pages "read as one page repeated ten times."
Measured, that isn't so: across the ten, only **14–18%** of sentence-level body
text is byte-identical on nine or more pages, and most of that is the standing
"agency names, form numbers, websites and fees change — confirm anything you
intend to rely on" caution, which should be identical everywhere. What repeats is
the *shape* — same five headings, same stat table, same "if you only do one
thing" box — and that repetition is the point of a reference shelf. You should be
able to land on Wyoming already knowing where the document lives because you read
Ohio. The templating problem was real, but it lived in the `<head>`, not the body.

Two related things noticed and deliberately left alone, for the owner to call:

- **Title tails.** Every state title ends `| Where a mineral owner looks it up |
  Oil, Visualized` — 52 characters of boilerplate on a tag that gets cut around
  60. The distinctive part is at the front, so it survives the truncation, but the
  section name could be dropped if the section name is not what people search.
- **No `og:` or `twitter:` tags, no JSON-LD, anywhere on the site.** A
  `GovernmentOrganization` or `WebPage` block on the state pages would be a
  bigger structured-data win than any description edit. Out of scope for a patch.

Validation: lxml parse clean on all eleven pages · all three version stamps moved
on all eleven (header comment, `<meta name="version">`, footer line) · zero stale
`1.0.2` strings remain · no page still carries the old description template.

---

## 2026-07-27 — Three SVG labels sitting where they shouldn't

`index.html` 1.6.1 → **1.6.2** (patch)
Files: `index.html`

**Fixed**

- Concept 13, step six — the *"When the money is actually due"* timeline SVG
  collided with itself in two places. The day-120 label was `text-anchor="end"`
  at `x="580"`, so *"first-ever payment is due"* grew leftward from the marker
  instead of sitting under it, ran back to roughly `x=447`, and printed on top of
  *"gas is due"* centred at `x="450"`. At the other end, the day-0 label was
  `text-anchor="start"` at `x="66"` against a tick at `x="60"`, so *"end of the
  month of sale"* extended 128px to the right of a marker it was supposed to
  name — reading as a caption that had drifted, not one that was anchored. Both
  were the anchor attributes, not the coordinates.

  The timeline is now rebuilt on a **700-wide viewBox** (was 640) with the axis
  running `x=90 → 650` at 4.5px per day. Every caption is `text-anchor="middle"`
  on its own marker, so each one is centred on the day it describes and the
  anchors can't be got wrong again. The day-120 caption is split across two
  lines — *"first payment / from a new well"* — which both fits the space and
  says the thing more plainly than *"first-ever"* did. Ticks, markers, day
  labels and both interest bands were re-spaced to the new axis; the oil and gas
  bands now run to the arrowhead rather than stopping short of it. Narrowest
  remaining gap between two captions on the same line is 72px.

- Concept 10, the two-card tax comparison — found while sweeping the rest of the
  file for the same fault. The severance card's *"to the State of Texas"* caption
  was centred at `x="47"` in a 300-wide viewBox and needed 107px, so its first
  character or so was cut off the left edge. SVG roots clip at the viewBox by
  default and nothing in `concepts.css` overrides that, so it was a real cut, not
  just a near miss. Split across two centred lines — *"to the State / of Texas"*
  — which keeps the caption over the tick that points at the 4.6% block.

- Concept 01's plan view and Concept 02's plat — the north arrow collided with
  the top-right corner tick on both plats. On Concept 01 the rose sits at
  `translate(415,40)`, putting the "N" glyph across roughly `x=412–418` on a
  baseline of `y=74`; the tick's horizontal arm runs `M410,68 h12`, so a 2px red
  line drew straight through the letter and read as a strikethrough. Concept 02
  had the same geometry at smaller scale, with the arrow's stem grazing its tick
  arm. Both roses moved outboard of the ticks — `translate(437,40)` on Concept
  01 and `translate(304,28)` on Concept 02 — which is one number each and leaves
  the drawings otherwise untouched. Clearances now 11.7px and 7px from the tick,
  with 19.7px and 13px of right margin inside the viewBox.

**Notes**

No content changed in any of the three fixes — same five deadlines, same statutory periods,
same ledger table below the timeline, same 4.6% and 7.5% rates on the tax cards,
and both `aria-label` narrations are unchanged and still accurate. These were
drawing bugs only.

Worth recording as a rule rather than a one-off: **end-anchored and
start-anchored text on a timeline is a trap.** The caption grows away from the
mark it belongs to, so it looks correct while it fits and silently walks into its
neighbour when the copy gets a word longer. Centre every caption on its marker
and widen the viewBox to buy the room at the ends.

All twenty-three inline SVGs in `index.html` were swept for the same pattern
while here — every `<text>` measured against its viewBox at the correct
advance width for its family (JetBrains Mono is exactly 0.6em; Spectral about
0.5em), and every pair sharing a baseline checked against each other. Two
findings from that pass, both now fixed — and the compass-rose collision on top,
which was reported rather than found, because the checker resolves `translate()`
against the viewBox but had nothing to say about a label sitting on a sibling
path. It does now.

Two apparent hits from the first sweep were confirmed false: the decline-curve
axis title is `rotate(-90)`, and the pooled-unit widget's stacked captions are
mutually-exclusive layers that `js/app.js` toggles, so they never paint at once.

Validation run before delivery: lxml parse clean · div/section/svg/g/text/table
tag balance clean · no duplicate IDs · 15 tabs matched to 15 panels · all 10
`data-goto-tab` targets resolve · `node --check js/app.js` clean · transform-aware
geometric bounds check across **all 23 inline SVGs** reports zero labels outside
a viewBox and no two labels overlapping on a shared baseline.

---

## 2026-07-27 — The same flex fault, on all ten state pages

`regulators/*.html` 1.0.1 → **1.0.2** (patch), all eleven pages
Files: `css/regulators.css` · all eleven `regulators/*.html`

**Fixed**

- `css/regulators.css` — the numbered steps in "The document to pull" broke on a
  phone: clipped in portrait, oddly spaced in landscape. Same fault as the
  Concept 12 bullets fixed earlier today, in a different rule. `.pullbox ol li`
  was `display:flex` so the numbered circle could hang off the left edge; flex
  blockifies every child, so each inline `<b>` naming a database or a form
  became its own flex item. Oklahoma step 4 — "Use the **imaging system** for
  the well documents themselves, including **Form 1002A**, the completion
  report" — was six side-by-side boxes rather than one sentence. Each wrapped
  inside its own narrow column, and their combined minimum width overflowed
  `.pullbox`, which hides overflow. In landscape there was room for the columns
  to sit side by side, so it read as strange spacing instead of a cut. The
  counter is now absolutely positioned and the `<li>` is an ordinary block.
  Geometry unchanged — same 20px circle, same 32px indent, same `.15rem` drop.
  **No markup was edited.**

**Notes**

Reported on Oklahoma, but present on all ten state pages: **44 list items**
across Texas, Pennsylvania, New Mexico, Louisiana, Oklahoma, North Dakota,
West Virginia, Colorado, Ohio and Wyoming. Every step in every "document to
pull" list bolds at least one system or form name, so every one of them was
affected. One rule, forty-four bugs.

Full re-audit after the fix: every `display:flex` selector across `base.css`,
`concepts.css`, `glossary.css` and `regulators.css` was cross-referenced against
all thirteen pages for containers holding bare text alongside an inline element.
**Zero remain.** Two patterns still match the shape but cannot reorder, because
each holds only a single run of text: the curriculum tab buttons (`.tab`, a
`<span>` number chip plus the label) and the hub map legend (`.map-legend
span.lg`, a colour swatch plus the caption). Both would scramble the moment
someone put an `<em>` mid-caption — worth remembering rather than pre-emptively
rewriting layout that currently renders correctly.

---

## 2026-07-27 — Two portrait-orientation layout faults

`index.html` 1.6.0 → **1.6.1** (patch)
Files: `css/concepts.css` · `index.html`

**Fixed**

- `css/concepts.css` — Concept 12's "which way does the evidence point?" bullets
  scrambled on a phone held upright. One item reads "Volumes below operating
  cost for a sustained stretch *before* the zeros began," and on a narrow screen
  it rendered as three side-by-side columns of wrapped text, so reading across
  the top line gave "volumes below operating / before / the zeros began." The
  cause was `display:flex` on `.dcol li`, used to hang the round bullet off the
  left edge. Flex blockifies every child, so the `<em>` became its own flex item
  and the sentence was cut into three independent boxes with `gap:.6rem` between
  them. Wide enough and they line up and look like a sentence; narrow and each
  one wraps inside its own column. The marker is now absolutely positioned and
  the `<li>` is an ordinary block, so inline markup flows as text again.
  Geometry is unchanged — same 6px dot, same 15.6px indent, same vertical seat.
  **No markup was edited**; `<em>before</em>` was correct all along.
- `css/concepts.css` — Concept 10's valuation-point slider clipped its own
  readout in portrait. The widget header is one flex row holding a
  `white-space:nowrap` label, a range input at `min-width:120px`, and an
  `<output>` at `min-width:118px` (that override exists so the four stop names
  don't shove the slider around as you drag). Those minimums total roughly
  378px; an iPhone in portrait leaves about 324px inside the padded,
  `overflow:hidden` panel. The row couldn't shrink, so it overflowed and the
  panel cut the right edge off the widest readout — "Point of sale" lost its
  tail. Below 620px the row now stacks: label and readout share the top line,
  the slider spans the full width beneath. The two per-concept `min-width`
  overrides (`#ppc`, `#shutin`) are scoped to `min-width:620px` so they no
  longer fight the stacked layout. **Affects every `.dil` widget** — Concepts
  05, 08, 10, 11 and 13 share this header — but Concept 10 was the only one
  whose readout ran long enough to overflow.

**Notes**

Both faults are the same species: a flex container whose minimum content width
exceeds a phone, inside a box that hides overflow. Neither shows up on a desktop
or on a phone turned sideways, which is why both survived to 1.6.0. Worth a look
at any other `display:flex` row that mixes bare text with an inline element —
an audit of all thirteen pages found only the tab buttons, and those hold a
`<span>` plus one text run, which can't reorder.

`.willcover` / `.willcover li` in `css/concepts.css` carry the same flex-`li`
shape and would fail the same way, but no page references either class. Dead
rules, flagged rather than changed. Also unchanged: the footer stamp on
`index.html` read `v1.6` where every other page prints all three digits; it now
reads `v1.6.1`.

---

## 2026-07-27 — "Only one calls it that"

`regulators/*.html` 1.0.0 → **1.0.1** (patch), all eleven pages
Files: `regulators/index.html` · `regulators/colorado.html` ·
`regulators/louisiana.html` · `regulators/new-mexico.html` ·
`regulators/north-dakota.html` · `regulators/ohio.html` ·
`regulators/oklahoma.html` · `regulators/pennsylvania.html` ·
`regulators/texas.html` · `regulators/west-virginia.html` ·
`regulators/wyoming.html`

**Fixed**

- `regulators/index.html` — the hub headline read "Every state has a Railroad
  Commission. Almost none of them *call* it that." "Almost none" understates it
  by ten out of ten: no state other than Texas calls its conservation agency a
  Railroad Commission, and no other state has an agency of that name doing
  anything else either — the Florida, Georgia, Mississippi, California and
  Nebraska railroad commissions all became public service or utility commissions
  decades ago. Now reads "Only one of them *calls* it that," which is both
  accurate and a better setup for the page. Verified 2026-07-27 against the
  RRC's own jurisdiction page and secondary reporting on the recurring rename
  bills.

**Changed**

- `regulators/index.html` — the 1917–1919 history entry now closes on why the
  name outlived the job: rail regulation left the agency for good in 2005, no
  other state kept the label, and Texas is the last Railroad Commission
  standing. Two sentences, added to give the corrected headline somewhere to
  land.

**Notes**

The ten state pages carry no content change. They move to 1.0.1 because the
section versions as a unit — all eleven footers have to agree, or the stamp
stops meaning anything.

---

## 2026-07-26 — Mobile wordmark bug and the glossary toolbar

`glossary.html` 1.1.0 → **1.1.1** (patch)
Files: `css/base.css` · `css/glossary.css` · `glossary.html`

**Fixed**

- `css/base.css` — the stray red dot that appeared partway down the left edge on
  phones and rode the sticky header down the page. Cause was a class-name
  collision, not a rendering artifact: the period in the wordmark is
  `<span class="dot">`, and the bare `.dot` rule for the 9px round ledger legend
  swatch also matched it. That rule's `display:inline-block` turned the period
  into an atomic inline, which is a line-break opportunity, so on a narrow screen
  the wordmark wrapped to three lines — `Oil,` / `Visualized` / `.` — inside a bar
  with a hard `height:62px`. The overflow painted outside the header. Every box
  property is now reset inside `.brand .mark .dot`; the ledger swatch rule is
  untouched. **Affects all thirteen pages**; no page markup needed editing.
- `css/base.css` — the wordmark can no longer shrink or wrap
  (`flex:0 0 auto` + `white-space:nowrap`). The nav is the thing that scrolls.
- `css/base.css` — `.bar` moved from `height:62px` to `min-height:var(--headh)`,
  so any future overflow grows the header instead of spilling over the page.

**Changed**

- `css/glossary.css` — the sticky filter toolbar was running ~208px on a phone,
  three wrapped rows of category chips. Under 720px it's now a two-row grid:
  search + result count on one row, chips on a single swipeable strip — the same
  pattern `.headnav` already uses. ~94px. Desktop layout unchanged.
- `css/base.css` — added a `--headh` token for the header height.
  `glossary.css` offsets its sticky toolbar by it, so the two stay locked.
- `css/base.css` — the header tagline now appears at 900px rather than 820px. At
  820 the wordmark plus nav overran the bar by a few pixels.

**Notes**

`index.html` needed no edit — the wordmark fix is entirely in the shared sheet, so
all thirteen pages picked it up at once. `backdrop-filter:blur()` on the header and
toolbar was an earlier suspect for this bug and is innocent; left in place.

---

## 2026-07-25 — Concept 13, The money trail

`index.html` → **1.6.0** (minor)
Files: `index.html` · `js/app.js`

**Added**

- Concept 13, *The money trail — purchaser to mailbox*: the plumbing between the
  wellhead sale and the check. The purchaser's lump sum landing in the operator's
  general account (one tank, six taps — no escrow, no trust); the division-order
  deck exploded across a worked $30,000 month; the two-stub toggle comparing
  itemized against netback (identical $112.30 net, identical $34.18 given up,
  only one of them visible); statutory stub contents and the 60-day certified-mail
  request; suspense as a ledger line; the automatic security interest and the
  unsecured-creditor trap; escheat at three years; interpleader; and a 48-month
  limitations window with 36 months expiring while you wait. Seven inline SVGs
  and an `initMoneyTrail()` module.
- Cross-link from Concept 07 into Concept 13.

**Notes**

- First tab built almost entirely on statute rather than case law, and it names
  no cases deliberately. Statutory authority and the two deliberate omissions are
  logged in ROADMAP.md → *Statutory maintenance note*. Verified 2026-07-25.
- Absorbed the planned "Suspense, escheat & unclaimed property" concept, which is
  no longer a separate row in the Tier 4 table.

---

## 2026-07-24 — The regulator section, and the CSS/JS split

`regulators/` → **1.0.0** (new section) · `glossary.html` → **1.1.0** (minor) ·
`index.html` → **1.4.0** (minor)
Files: `regulators/index.html` + ten state pages · `css/base.css` ·
`css/concepts.css` · `css/glossary.css` · `css/regulators.css` · `js/app.js` ·
`js/glossary.js` · `js/regulators.js` · `index.html` · `glossary.html` ·
`sitemap.xml`

**Added**

- **Where to look it up** (`regulators/`) — the site's third section and first
  multi-page one. A hub plus ten state pages covering the top ten producing
  states by combined oil and gas (EIA 2023, 6:1 BOE): TX, PA, NM, LA, OK, ND, WV,
  CO, OH, WY. Each state page gives the agency, where it came from, the one
  document a mineral owner should pull and how to get there, what else it
  publishes, and how it differs from Texas.
- Hub carries a clickable tile map, the ten-state comparison table, the 1859→now
  history, and an interactive API-number decoder anchored on the horseshoe well.
- Shared three-way site nav in the header of every page: Concepts · Clause
  dictionary · Where to look it up.
- `sitemap.xml` grew to 13 URLs. Hub-and-spoke was chosen precisely for this —
  each state page is a separate rankable URL with its own title and description,
  which a tab inside the single-page curriculum could never be.

**Changed**

- **CSS and JS came out of the HTML.** The trigger condition in the build
  conventions (a third page) was met, so the inline blocks were extracted to
  `css/base.css` plus one sheet per section, and `js/app.js` plus one script per
  section. Verified by selector diff against the v1.3 inline stylesheet: no rules
  dropped. All paths stay relative, so the site still previews off disk.

---

## 2026-07-23 — Concept 10 case-law verification

Files: `ROADMAP.md`

**Changed**

- Concept 10's decided cases verified current as of this date and logged in
  ROADMAP.md → *Case-law maintenance note*: *Fasken v. Puig* reversing the San
  Antonio COA; *City of Crowley v. TotalEnergies* petition denied 2026-05-01,
  status changed from "pet. filed"; *Clifton v. Johnson* deliberately excluded as
  a fixed-vs-floating case, not a PPC case. Re-verify before any substantial edit
  to Concept 10 or 12.

---

## 2026-07-19 — Versioning introduced

`index.html` → **1.0.0**
Files: `index.html`

**Added**

- Version header comment, `<meta name="version">` and `<meta name="last-updated">`
  tags, and a discreet footer version line. This is what makes "which file is
  newest?" answerable at a glance.

**Removed**

- The visible `v0.1` beta tag from the UI.

---

## Before 2026-07-19 — pre-versioning

Concepts 01–12 and the first release of the Lease Clause Dictionary were built
before the version scheme existed, so there is no per-build record of them. What
they contain is documented in ROADMAP.md's tier tables rather than here.

---

## Backfill note

Entries dated before 2026-07-26 were reconstructed on 2026-07-26 from version
headers, footer stamps, `sitemap.xml` lastmod dates, and ROADMAP.md, not from a
contemporaneous log. Dates and scope are reliable; the exact version numbers
below are **not recorded anywhere** and were skipped rather than guessed:

- `index.html` 1.1.0, 1.2.0, 1.3.0, 1.5.0 — what shipped in each, and when.
  Concepts 10, 11 and 12 landed somewhere in here; Concept 10's case-law check is
  dated 2026-07-23, which brackets it.
- `glossary.html` 1.0.0 — the dictionary's first release date.

Fill these from `git log` if the commit messages carry enough, and delete this
note once they're in. Everything from 2026-07-26 forward is logged as it happens.
