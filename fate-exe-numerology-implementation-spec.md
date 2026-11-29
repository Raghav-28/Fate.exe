# Fate.exe — Numerology Experience
## Step-by-step implementation, styling and data-reference specification

**Goal:** Add a second complete journey to Fate.exe: a DOB-based Numerology experience with Mulank, Bhagyank, an animated Lo Shu 3×3 grid, interpretations and a shareable result.

**Product rule:** This is another chapter of the existing Fate.exe experience. Preserve the Tarot journey and reuse its design language and working components.

## 1. Repository audit — do this first

Before coding, inspect the existing repository:
1. Identify framework, routing, styling, fonts, theme tokens, animation library and component conventions.
2. Inspect Tarot landing, transitions, reading flow, result view and sharing implementation.
3. Identify reusable components and utilities.
4. Do not rewrite or restructure working Tarot code.
5. Do not add another framework, animation library or UI kit without a clear reason.
6. Present a short audit and proposed file list before broad changes.

Live visual reference: https://fate-exe-zeta.vercel.app/

The local source code is the implementation source of truth; the live site is a visual reference.

## 2. Product entry points

Fate.exe will contain two journeys:

- **Tarot Reading** — existing experience.
- **Numerology** — new experience.

Suggested route: `/numerology` (adapt to current routing).

Suggested landing-page copy:

**Tarot**
- Heading: `THE CARDS ARE WAITING`
- Copy: `A reading is not about knowing the future. It is about listening to what you already know.`
- CTA: `BEGIN READING`

**Numerology**
- Heading: `YOUR NUMBERS HOLD A STORY`
- Copy: `Discover what your birth date has to say through the ancient art of numerology.`
- CTA: `START CALCULATION`
- Disclaimer: `For entertainment & self-reflection.`

Place the Numerology entry below or alongside the existing Tarot entry, depending on the current home-page layout. A subtle Lo Shu grid motif can distinguish it from Tarot card artwork.

## 3. Complete user journey

### Screen 1 — Numerology introduction
- Small label: `A DIFFERENT WAY TO EXPLORE`
- Heading: `YOUR NUMBERS HOLD A STORY`
- Supporting copy: `Discover what your birth date has to say.`
- CTA: `START CALCULATION`
- Small disclaimer: `For entertainment & self-reflection.`
- Use the same cinematic transition language as Tarot.

### Screen 2 — Date of birth
- Heading: `LET'S BEGIN WITH YOUR BIRTH`
- Copy: `Every number has a story. Let's discover yours.`
- One clearly labelled date-of-birth input.
- CTA: `REVEAL MY NUMBERS`.

Validation and privacy:
- Validate actual calendar dates; reject future dates.
- Handle empty and invalid values with understated feedback.
- Do not ask for name, birth time, gender, phone number or location in V1.
- Calculate in the browser. Do not transmit or persist DOB.
- Keep DOB only in transient application state and clear it when restarting.

### Screen 3 — Mulank and Bhagyank reveal

Reveal the two numbers separately, with the arithmetic shown.

**Mulank (Birth/Driver Number):** reduce the birth day to one digit.
- 8 → 8
- 17 → 1 + 7 = 8
- 29 → 2 + 9 = 11 → 1 + 1 = 2

**Bhagyank (Destiny/Conductor Number):** add all digits of the full DOB and reduce to one digit.
- 17-05-1992
- 1 + 7 + 0 + 5 + 1 + 9 + 9 + 2 = 34
- 3 + 4 = 7

For V1, consistently reduce to a single digit. Do not preserve 11, 22 or 33 as master numbers unless a separately documented mode is intentionally added.

Labels:
- `YOUR MULANK`
- `YOUR BHAGYANK`

Do not present these values as scientific personality measurements or factual predictions.

### Screen 4 — Animated Lo Shu grid

Use this fixed layout:

| 4 | 9 | 2 |
|---|---|---|
| 3 | 5 | 7 |
| 8 | 1 | 6 |

Every row, column and diagonal totals 15.

Animation:
1. Draw the grid outline.
2. Show DOB digits at the top in their original order.
3. Animate each non-zero digit into its matching cell.
4. Repeated digits stack or appear as multiple distinct glyphs in the same cell.
5. Skip zero; there is no zero cell.
6. Let the grid settle, then transition to insights.
7. Keep digit order deterministic; never randomly place digits.
8. Respect `prefers-reduced-motion` and provide an immediate/static result mode.

**Do not silently add Mulank or Bhagyank into the grid.** The chosen convention must be explicit (see Section 4).

### Screen 5 — Grid overview

Show:
- Numbers present.
- Repeated numbers and their counts.
- Missing numbers.
- Complete, partial and empty lines/planes under the selected convention.
- Mulank and Bhagyank recap.
- A short label identifying the grid calculation method.

Do not describe missing numbers as defects or repeated numbers as guaranteed superiority.

### Screen 6 — Personal insights

Suggested sections:
1. `YOUR NUMBER PATTERN`
2. `REPEATED NUMBERS`
3. `NUMBERS TO EXPLORE`
4. `YOUR PLANES`
5. `YOUR MULANK`
6. `YOUR BHAGYANK`
7. `YOUR OVERALL READING`

Use reflective language:
- “This number is traditionally associated with…”
- “You may relate to…”
- “A theme worth exploring is…”
- “This can be a reminder to practise…”

Avoid deterministic claims such as “You will become rich”, “You are destined to be a leader”, “You cannot succeed in…”, or “You must choose this career”. Career-related content may describe broad interests or working-style themes, never prescribe a profession or predict success.

### Screen 7 — Detailed reading

Use the same narrative/editorial style as Tarot. Do not dump every interpretation into one wall of text.

Suggested sections:
- Natural strengths and themes
- Repeated-number themes
- Areas for reflection
- Mental, emotional, practical and other plane interpretations
- Mulank interpretation
- Bhagyank interpretation
- Combined reflection

Reveal sections progressively. Keep the grid visible or easily accessible.

### Screen 8 — Shareable result

Create a designed share card containing:
- Fate.exe branding
- Mulank and Bhagyank
- Lo Shu grid
- A few key insights
- `For entertainment & self-reflection`

Actions:
- `DOWNLOAD IMAGE`
- `SHARE` using Web Share API where supported.
- Download fallback when native sharing is unavailable.

Do not expose DOB in a public URL or share image. Do not create a public share link that requires storing DOB on a server.

### Screen 9 — Farewell / restart

Suggested copy:

**THE NUMBERS HAVE SPOKEN.**

`Your numbers offer a perspective. What you do with it is yours to decide.`

CTA: `EXPLORE AGAIN`

Restart clears previous transient state and returns to the Numerology introduction or DOB input.

## 4. Calculation conventions — decide and document

Lo Shu implementations differ, especially on whether the grid contains only DOB digits or also Mulank and Bhagyank. There is no single convention that should be silently treated as universal.

Implement two explicit modes in the calculation engine:

### Mode A — DOB digits only
1. Format DOB as `DDMMYYYY`.
2. Ignore every zero.
3. Place every remaining digit in its matching Lo Shu cell.
4. Preserve repeats as counts.

### Mode B — DOB digits + core numbers
1. Start with non-zero digits from `DDMMYYYY`.
2. Add Bhagyank as one extra grid entry.
3. Add Mulank as one extra entry only when the birth day has two digits, if following the referenced implementation.
4. Preserve repeats.
5. Label the result `DOB digits + Mulank/Bhagyank`.

Choose one default only after reviewing the references and deciding which tradition Fate.exe will present. Mode A is the simpler transparent default; Mode B can be offered as an explicitly labelled alternative. Never mix them.

### Core formulas
- Mulank: reduce birth day to one digit.
- Bhagyank: sum all digits of full DOB and reduce to one digit.
- V1 reduction: repeatedly sum digits until the result is 1–9.
- Validate the calendar date before calculating.

### Grid layout

```js
export const LO_SHU_LAYOUT = [
  [4, 9, 2],
  [3, 5, 7],
  [8, 1, 6],
];
```

Create counts for 1 through 9. Ignore 0. Increment the count matching each included digit. Map by digit value, never by arbitrary array index.

### Eight lines / planes

Rows:
- 4-9-2
- 3-5-7
- 8-1-6

Columns:
- 4-3-8
- 9-5-1
- 2-7-6

Diagonals:
- 4-5-6
- 2-5-8

Different sources assign different names and meanings to these lines. Store definitions as data rather than hardcoding one tradition as universal.

Each plane record should contain:
- Stable ID
- Three number IDs
- Display name
- Interpretation
- Source/tradition note

Status:
- Complete: all three numbers are present.
- Empty: all three numbers are absent.
- Partial: otherwise.

A complete plane does not prove ability; an empty plane does not prove inability.

## 5. GitHub repositories and research references

### Primary code reference — Lo Shu Grid Calculator

https://github.com/girishlade111/lo-shu-grid-calculator

Use as the first reference for:
- DOB digit extraction
- Lo Shu cell placement
- Repeated/missing number detection
- Basic client-side calculation flow

A repository mirror/search result reports Vanilla HTML/CSS/JavaScript and a CC0 1.0 license. **Before copying anything**, clone/open the actual GitHub repository and verify its current `LICENSE` file and that it applies to the files you intend to reuse. Retain required notices. If unclear, reimplement the small calculation functions from the documented rules instead of copying. Do not copy its UI.

Clone for inspection:

```bash
git clone https://github.com/girishlade111/lo-shu-grid-calculator.git
```

Treat it as a reference implementation, not a package dependency.

### Additional GitHub references

**HexaNumerology**
https://github.com/NeaByteLab/HexaNumerology

- JavaScript library for other numerology calculations.
- Not a Lo Shu-specific source of truth.
- Repository reports MIT license.
- Inspect API and license before any reuse.
- Do not add unrelated Western/Chinese/Javanese features just because the library contains them.

**gr8monk3ys/numerology**
https://github.com/gr8monk3ys/numerology

- Small Next.js/TypeScript numerology project.
- Useful architectural reference for separating a pure calculation engine from UI and adding tests.
- Repository reports GPL-3.0. Do not copy/adapt source unless GPL obligations have been reviewed and explicitly accepted. Prefer conceptual reference only.

### Interpretation research references (not GitHub datasets)

Compare these sources to understand conventions and build a small, attributed interpretation library. Do not scrape whole sites or copy long passages.

- GitHub Lo Shu guide: https://github.com/lo-shu-grid-calculator
- Astro Baby Name: https://astrobabyname.com/tools/lo-shu-grid-calculator
- JyotishGrid: https://jyotishgrid.com/tools/lo-shu-grid-calculator
- RishiSetu: https://rishisetu.com/lo-shu-grid-calculator/
- API for Astrology worked method: https://apiforastrology.com/blog/how-lo-shu-grid-is-built
- Lo Shu methodology: https://loshugridcalculators.com/methodology/

These sources illustrate differing conventions. Record the selected method and source notes in the project. Numerology is not scientifically validated.

### Data policy

Do not assume one authoritative, freely reusable dataset exists for all Mulank, Bhagyank, repeated-number, missing-number and plane interpretations.

For V1:
1. Use the primary GitHub reference for calculation structure only, after license review.
2. Create Fate.exe-owned JSON interpretation files.
3. Write concise original summaries based on researched themes.
4. Keep source/tradition notes alongside the data.
5. Do not copy large blocks of interpretation text.
6. Do not use an external API for calculations.

Suggested data files:

```text
features/numerology/
  data/
    numberMeanings.json
    mulankMeanings.json
    bhagyankMeanings.json
    repeatedNumberMeanings.json
    missingNumberMeanings.json
    planeDefinitions.json
    planeInterpretations.json
```

Each interpretation record should include:
- `id`
- `title`
- `shortDescription`
- `fullDescription`
- `strengthThemes`
- `reflectionThemes`
- `tradition`
- `sourceNotes`

## 6. Styling specification

### Palette
Use existing Fate.exe theme tokens where available. Suggested reference values:
- Near-black: `#0C0B10`
- Deep charcoal: `#17141A`
- Antique gold: `#B99A6B`
- Warm ivory: `#F1E8D8`
- Muted text: `#A59DA0`
- Low-contrast bronze borders

### Typography
- Reuse existing editorial serif for major headings.
- Reuse existing sans-serif for body copy and controls.
- Small, letter-spaced uppercase labels.
- Generous whitespace.
- No decorative font that conflicts with Tarot.

### Atmosphere
- Same dark cinematic background as Tarot.
- Subtle grain, sparse particles, soft radial lighting and restrained depth.
- A faint geometric Lo Shu motif may appear in the Numerology intro.
- Keep the grid crisp and readable.
- Avoid busy occult stock imagery.

### Grid styling
- Thin bronze/gold cell borders.
- Deep charcoal cell backgrounds.
- Warm ivory digits.
- Repeated digits shown as neat clusters, never overlapping.
- Missing cells remain visible with a subtle empty-state treatment.
- Restrained glow, no neon.
- Nine equal-sized cells.

### Motion
Reuse the project's current animation library.
- Page transitions: opacity + slight vertical movement.
- Number reveal: scale + opacity + subtle light sweep.
- Grid construction: sequential digit movement with controlled easing.
- Insight sections: short staggered reveal.
- Final screen: gentle zoom or fade.

Avoid constant movement, random digit placement, excessive glow/blur/particles, long blocking animations, and expensive layout animation where transform/opacity will work. Respect `prefers-reduced-motion`; in reduced-motion mode, show the completed grid immediately or use minimal fades.

### Responsive
Desktop:
- Centred reading with comfortable max-width.
- Prominent grid with supporting insights beside or below it, depending on current layout.

Mobile:
- Single-column layout.
- Square, legible grid.
- No horizontal overflow.
- Touch-friendly controls.
- Share actions wrap naturally.
- DOB input easy to use.
- Animation must not cause page jumps.

## 7. Suggested architecture

Adapt to the current codebase rather than forcing this exact structure.

```text
features/
  numerology/
    components/
      NumerologyLanding
      BirthDateInput
      NumberReveal
      LoShuGrid
      LoShuCell
      GridAnimation
      GridOverview
      NumberInsights
      PlaneAnalysis
      DetailedReading
      ShareReading
      NumerologyFarewell
    data/
      numberMeanings.json
      mulankMeanings.json
      bhagyankMeanings.json
      repeatedNumberMeanings.json
      missingNumberMeanings.json
      planeDefinitions.json
      planeInterpretations.json
    utils/
      validateBirthDate
      reduceToSingleDigit
      calculateMulank
      calculateBhagyank
      extractDateDigits
      buildLoShuGrid
      analyzeRepeatedNumbers
      analyzeMissingNumbers
      analyzePlanes
      generateNumerologyReading
    hooks/
      useNumerologyReading
    tests/
      calculations.test
      loShuGrid.test
      planeAnalysis.test
```

Suggested state flow:

```text
intro
 -> dob-entry
 -> number-reveal
 -> grid-animation
 -> grid-overview
 -> detailed-reading
 -> share
 -> farewell
```

Keep the calculation engine pure and independent of React/UI. The same DOB and selected convention must always produce the same result.

## 8. Phased implementation plan

### Phase 0 — Audit and decisions
- Inspect current project and Tarot flow.
- Identify reusable components, fonts, colours, animations and sharing.
- Inspect the GitHub reference and verify license.
- Agree on default grid convention.
- Present implementation plan and file list.

**Acceptance:** No broad code changes before audit is complete.

### Phase 1 — Landing integration
- Add Numerology entry.
- Add route/navigation.
- Match existing styling.
- Verify Tarot remains unchanged.

**Acceptance:** Both journeys work; Tarot is not regressed.

### Phase 2 — Calculation engine
- Date validation.
- Mulank and Bhagyank.
- DOB digit extraction.
- Both grid conventions.
- Counts, repeated/missing numbers and planes.
- Unit tests using manually verified examples.

**Acceptance:** Deterministic, independently tested calculations.

### Phase 3 — DOB and number reveal
- DOB screen and validation states.
- Reveal Mulank and Bhagyank.
- Show arithmetic.
- Back action.

**Acceptance:** Valid/invalid dates work; no network request.

### Phase 4 — Grid animation
- Build 3×3 grid.
- Animate digits into correct cells.
- Display repeats clearly.
- Skip zero.
- Reduced-motion fallback.

**Acceptance:** Animation always matches computed data.

### Phase 5 — Interpretation engine
- Create JSON interpretation data.
- Present/repeated/missing insights.
- Analyse all eight planes.
- Explain selected grid convention.
- Add Mulank/Bhagyank interpretations.
- Generate a cohesive deterministic summary.

**Acceptance:** No unsupported claims, missing-data crashes or random interpretations.

### Phase 6 — Detailed reading
- Build narrative sections.
- Progressive reveal.
- Match Tarot typography and spacing.
- Navigation back to grid.

**Acceptance:** Readable on desktop/mobile; not a generic report.

### Phase 7 — Sharing
- Design result image.
- Implement image export.
- Native share where available.
- Download fallback.
- Do not expose DOB.

**Acceptance:** Image is legible and displays correct derived values.

### Phase 8 — QA and polish
- Desktop/mobile breakpoints.
- Keyboard navigation and visible focus.
- Reduced-motion mode.
- Month/year boundaries and leap years.
- All nine numbers, repeats, missing numbers, complete/empty planes.
- Console and network checks.
- Verify DOB is not logged, sent or persisted.
- Separate visual polish pass.

**Acceptance:** End-to-end Numerology works without Tarot regressions.

## 9. Required tests

Test at minimum:
1. Single-digit birth day (e.g. day 8).
2. Two-digit birth day (e.g. day 17).
3. DOB containing zeros.
4. Multiple repeated digits.
5. Several missing numbers.
6. Complete row.
7. Empty row.
8. Complete column.
9. Complete diagonal.
10. Leap-day DOB.
11. Invalid date.
12. Future DOB.
13. Both grid conventions.
14. Reduced-motion mode.
15. Mobile layout.
16. Native share unavailable / download fallback.

Verify expected results manually or against a documented example. Do not test a function only against another function that shares the same assumptions.

## 10. Privacy, accessibility and disclaimer

Privacy:
- Client-side calculation.
- No DOB in analytics, logs, backend requests or public URLs.
- No localStorage/sessionStorage persistence by default.
- Clear transient state on restart.

Accessibility:
- Semantic headings and labels.
- Keyboard access to all controls.
- Visible focus states.
- Readable contrast.
- Do not use colour as the only signal for present/missing/repeated values.
- Reduced-motion support.
- Screen-reader-friendly grid labels and counts.

Disclaimer:
`Numerology is a traditional belief system and is not scientifically validated. This reading is intended for entertainment and self-reflection, not as a substitute for professional advice or personal judgement.`

## 11. Definition of done

- [ ] Tarot remains fully functional and visually unchanged.
- [ ] Numerology has its own entry point.
- [ ] DOB validates correctly.
- [ ] Mulank and Bhagyank are correct.
- [ ] Grid convention is explicit and visible.
- [ ] Grid uses 4-9-2 / 3-5-7 / 8-1-6.
- [ ] Zero is excluded.
- [ ] Repeated and missing numbers are correct.
- [ ] All eight lines/planes are evaluated.
- [ ] Animation matches calculation.
- [ ] Interpretations are data-driven.
- [ ] Detailed reading is cohesive and readable.
- [ ] Share/download works.
- [ ] DOB is not unnecessarily transmitted or persisted.
- [ ] Mobile layout is polished.
- [ ] Reduced-motion mode works.
- [ ] No console errors.
- [ ] No Tarot regressions.
- [ ] Final visual polish pass completed.

## 12. Coding-agent working rules

Work phase by phase; do not implement the entire feature in one giant change.

Before each phase:
1. State files to create/modify.
2. Explain how the phase fits existing architecture.
3. Explain how existing Tarot behaviour is protected.

After each phase:
1. Run available tests/build/lint.
2. Report changes.
3. Report assumptions and unresolved convention questions.
4. Do not claim completion unless acceptance criteria pass.

Do not:
- Replace the Tarot landing page or rewrite the Tarot flow.
- Add auth, database, backend or AI API for V1.
- Copy another project's UI.
- Copy interpretation text wholesale.
- Invent rules or silently combine traditions.
- Store or transmit DOB unnecessarily.
- Add unrelated astrology/name-numerology features.

**Priority:** transparent calculation method and correctness → cohesive experience → grid animation → interpretation quality → sharing → visual polish.
