# THE TAROT EXPERIENCE
## Coding Agent Build Specification

### 1. YOUR ROLE

Act as a **senior frontend engineer + interaction designer + motion designer**.

Your job is not simply to make a functional tarot website. Your job is to build a **polished, cinematic, playful interactive experience** where the user feels like they have entered a mysterious digital tarot-reading world.

The final product should feel closer to:
- an interactive fantasy-film opening
- a premium game interface
- a cinematic storytelling experience

and NOT like:
- a generic AI-generated website
- a SaaS landing page
- a dashboard
- a CRUD application
- a collection of cards on a webpage

Prioritize:
1. Visual quality
2. Interaction quality
3. Animation choreography
4. Typography
5. Spacing
6. Card presentation
7. Responsive design
8. Performance
9. Clean component architecture

The user will provide two datasets:

**Tarot image dataset:** `[USER WILL PROVIDE LOCATION]`

**Tarot information/data dataset:** `[USER WILL PROVIDE LOCATION]`

Inspect both datasets before implementation.

Do not invent card information when the supplied dataset already contains it.

---

# 2. PRODUCT CONCEPT

The user enters a mysterious digital tarot chamber.

They see an atmospheric welcome screen.

They click **BEGIN READING**.

The interface transforms into a cinematic deck-awakening sequence where tarot cards fly/orbit into the scene and arrange themselves into a grid.

The user chooses **three cards**, one at a time.

Each chosen card receives a dramatic cinematic reveal.

The card's artwork becomes the visual source for the surrounding atmosphere by extracting its dominant colors.

The user sees:
- card name
- keywords
- symbolism
- meaning
- relevant theory/data from the supplied dataset

After three cards are selected, they are presented as:

**Card 1 → Past**

**Card 2 → Present**

**Card 3 → Future**

The user can explore the three-card reading through a smooth horizontal/swipe interaction.

Finally, the three cards are combined into one playful interpretation.

The experience ends with:

> THE CARDS HAVE SPOKEN.

> What happens next is yours to decide.

> May luck find you. ✦

---

# 3. IMPORTANT PRODUCT PRINCIPLE

The website should not feel like multiple unrelated screens.

It should feel like **one continuous experience**.

Avoid:

`Page 1 → Page 2 → Page 3`

Instead think:

`Scene → transformation → scene → transformation → reveal → transformation`

The user should feel like they are moving deeper into the same world.

---

# 4. INITIAL V1 DECK

For the first prototype, use **12 Major Arcana cards**:

1. The Fool
2. The Magician
3. The High Priestess
4. The Empress
5. The Emperor
6. The Hierophant
7. The Lovers
8. The Chariot
9. Strength
10. The Hermit
11. Wheel of Fortune
12. Justice

Do NOT build the full 78-card experience first.

The architecture must however be designed so that expanding:

**12 → 22 → 78**

does not require rewriting the interaction system.

---

# 5. SCREEN 01 — THE ENTRANCE

## Purpose

Immediately establish atmosphere.

This should NOT look like a normal website hero section.

## Visual

Full viewport.

Background:
- almost black
- extremely subtle navy/violet atmosphere
- faint fog
- tiny particles
- distant barely-visible tarot card silhouettes
- very subtle mystical circular geometry if it fits

Do NOT cover the screen with zodiac symbols or obvious occult decoration.

Keep it elegant.

## Center content

**THE CARDS ARE WAITING**

Supporting text:

> A reading is not about knowing the future.  
> It is about listening to what you already know.

Primary CTA:

**BEGIN READING**

## Animation

On initial load:
1. Background slowly breathes.
2. Particles move extremely slowly.
3. Main title fades in.
4. Supporting text fades in.
5. Button appears last.

The animation should be subtle.

When hovering the button:
- slight brightness increase
- subtle glow
- tiny movement if appropriate

Do NOT make the button bounce or aggressively scale.

## Button click

When clicked:
1. Button reacts.
2. Background becomes slightly darker.
3. Existing content begins moving upward/fading.
4. Tarot cards begin appearing.
5. Transition into the deck awakening scene.

This should feel like entering another layer of the experience.

---

# 6. SCREEN 02 — AWAKENING THE DECK

This is one of the most important moments of the website.

Do NOT simply fade into the card grid.

## Animation

After the welcome screen disappears:

Tarot cards begin entering from different areas of the screen.

Some:
- move from left
- move from right
- move from top
- move from bottom
- appear from depth
- rotate slightly

They gather around an invisible central point.

They briefly orbit/circle around each other.

Then they begin moving toward their final grid positions.

Finally:

**WHOOSH**

The cards settle into the grid.

## Important

The cards should NOT move randomly.

Animation should feel choreographed.

Use:
- different delays
- different rotation values
- different starting positions
- controlled easing
- natural deceleration

Avoid:
- jitter
- random shaking
- excessive spinning
- chaotic movement

The final grid should feel like the cards intentionally arranged themselves.

---

# 7. SCREEN 03 — THE DECK

Once the cards settle:

Top area:

**YOUR READING**

Then:

> Choose three cards.  
> Don't think too much. Trust your instinct.

## Layout

Desktop:

**4 × 3 grid**

Mobile:

Adapt to available space.

Do not blindly force 4 columns on mobile.

The card artwork must remain readable.

## Card idle state

Cards should feel slightly alive.

Use extremely subtle:
- floating
- rotation
- depth
- shadow

Do not make them constantly glow.

## Hover state

When desktop user hovers:
- card lifts
- slight perspective movement
- subtle rotation toward cursor
- shadow changes
- soft aura appears

The card should feel physical.

## Selected card

When clicked:
- card becomes the focus
- other cards reduce in prominence
- card travels from its original position toward center

Do not instantly teleport it.

---

# 8. CARD SELECTION RULES

The user must select exactly three cards.

After selection:

The selected card becomes unavailable.

The user must never be able to select the same card again.

The remaining cards should smoothly reposition.

Do NOT abruptly re-render the grid with cards jumping around.

Use layout animation so the remaining cards naturally move into their new positions.

Show progress somewhere subtle:

`1 / 3`

Then:

`2 / 3`

Then:

`3 / 3`

Do not make progress UI visually dominant.

---

# 9. SCREEN 04 — CINEMATIC CARD REVEAL

This is the signature interaction.

When the user selects a card:

### Step 1
Other cards:
- dim
- slightly blur
- become non-interactive

### Step 2
Selected card moves to the center.

### Step 3
Card scales up.

### Step 4
Perform a polished reveal/flip.

### Step 5
Create a large atmospheric version of the same card behind it.

The background card should be:
- heavily blurred
- low opacity
- enlarged
- color-enhanced

This produces the feeling that the card is radiating its energy into the environment.

### Step 6
Extract colors from the card image.

Use those colors for:
- background gradient
- glow
- aura
- shadow tint
- subtle particle illumination

---

# 10. DYNAMIC CARD COLOR SYSTEM

Do NOT manually assign colors to each card.

Use image-based color extraction.

Possible libraries:
- Color Thief
- node-vibrant
- another lightweight maintained color extraction library

For every selected card:

1. Load artwork.
2. Extract dominant colors.
3. Create a controlled palette.
4. Convert palette into CSS variables.

Example:

```css
--card-primary
--card-secondary
--card-glow
--card-dark
```

Use those variables for the current scene.

Important:

The extracted colors must be darkened/controlled so that text remains readable.

The artwork determines the atmosphere, but the UI must remain usable.

If extraction fails, fall back to:
- midnight
- deep violet
- muted gold

Do not allow a bright card to suddenly turn the whole website into a bright unreadable background.

---

# 11. CARD REVEAL UI

After reveal:

Center:

**CARD ARTWORK**

Below or around it:

**THE FOOL**

Then:

`BEGINNINGS · FREEDOM · ADVENTURE`

Then a short symbolic statement.

For example:

> A leap into the unknown.

The exact content must come from the supplied dataset.

Do not invent meanings unnecessarily.

---

# 12. SCREEN 05 — CARD MEANING

Keep the card visually dominant.

Do not turn the reveal screen into a text-heavy article.

Show:

### Card Name

### Keywords

2–4 important keywords.

### Short Meaning

A concise interpretation.

### Symbolism / Theory

Use relevant information from the dataset.

## Text animation

Do not dump everything simultaneously.

Reveal text progressively.

Example:

```text
THE FOOL
↓
BEGINNINGS
↓
FREEDOM
↓
ADVENTURE
↓
short interpretation
```

Use subtle fade/slide/blur transitions.

The user should feel like the card is being "explained" to them.

---

# 13. CONTINUE

At the bottom:

**CONTINUE**

When clicked:
1. Meaning fades.
2. Selected card returns to a smaller representation or exits.
3. Scene transitions back to the deck.
4. Selected card is removed from available choices.
5. Remaining cards reposition smoothly.

---

# 14. SECOND CARD

The same interaction happens.

However, now the user understands the system.

Therefore:
- transitions can be slightly faster
- instructions can be shorter
- keep the visual quality consistent

Show:

`2 / 3`

Then:

> Choose again.

Do not explain the entire interface again.

---

# 15. THIRD CARD

Same interaction.

Show:

`3 / 3`

After the third card's meaning:

Instead of CONTINUE:

**REVEAL MY READING**

This should feel like a payoff.

---

# 16. FINAL THREE-CARD EXPERIENCE

Transition to a calmer composition.

Bring all three selected cards into view.

Initially:

```text
CARD 1     CARD 2     CARD 3
```

Then reveal their roles:

```text
PAST       PRESENT       FUTURE
```

Important:

Do NOT tell the user before selection that the three cards correspond to Past / Present / Future.

The user should discover this only after choosing all three.

---

# 17. THREE-CARD NAVIGATION

Desktop:

Allow click/drag/swipe-style interaction.

Mobile:

Natural horizontal swipe.

Focused card:
- larger
- brighter
- more atmospheric

Non-focused cards:
- slightly smaller
- dimmer
- further back

The experience should feel like moving through three chapters.

For each card display:
- PAST / PRESENT / FUTURE
- Card name
- Keywords
- Short interpretation

---

# 18. COMBINED READING

After exploring the three cards:

Bring all three back into a single composition.

Display:

**THE THREE CARDS HAVE SPOKEN**

Then create a concise combined interpretation using the three selected cards and their existing meanings.

Do NOT call an AI API for V1.

Use deterministic frontend logic/data.

The interpretation should feel cohesive rather than simply concatenating three paragraphs.

For example:

> Your cards suggest a journey from something familiar, through uncertainty, toward a moment that asks you to trust your own instincts.

Keep it concise.

---

# 19. IMPORTANT DISCLAIMER

This is a fun/reflection experience.

Do not present tarot as scientifically verified future prediction.

Use subtle wording such as:

> For entertainment & reflection.

Avoid breaking the immersion with a large legal disclaimer.

---

# 20. FINAL SCREEN — FAREWELL

After the combined reading:

The environment becomes quieter.

Cards slowly:
- recede
- shrink
- fade

Particles remain briefly.

Center:

**THE CARDS HAVE SPOKEN.**

Then:

> What happens next is yours to decide.

Then:

> May luck find you. ✦

Actions:

**READ AGAIN**

**SHARE READING**

If SHARE READING is not implemented cleanly in V1, leave it as a future-ready action rather than building a bad sharing experience.

Small footer:

> For entertainment & reflection.

The ending should feel like the final shot of a movie.

Not like a webpage footer.

---

# 21. VISUAL THEME

Overall:

**Dark + premium + mysterious + cinematic + playful**

## Base colors

Background:

Near black.

Use subtle:
- midnight blue
- deep indigo
- deep violet

Accent:

Muted antique gold.

Text:

Warm white / ivory.

Avoid pure white everywhere.

## Do NOT use

- excessive neon purple
- rainbow gradients
- giant glowing text
- excessive glassmorphism
- random gradient blobs
- generic AI landing-page visuals
- excessive rounded cards
- huge shadows everywhere
- excessive gold decoration
- crystal-ball clichés everywhere
- witch imagery
- zodiac symbols covering the interface

The tarot artwork should be the main visual identity.

---

# 22. TYPOGRAPHY

Use two complementary typefaces.

Display:

Elegant serif / editorial / cinematic.

Body/UI:

Clean modern sans-serif.

Major headings should feel like titles.

Supporting text should remain extremely readable.

Do not use more than 2–3 font families.

---

# 23. ATMOSPHERE

Use subtle:
- particles
- fog
- grain/noise
- light rays
- blur
- depth
- shadows

But everything must be restrained.

The user should notice the atmosphere subconsciously rather than think:

> "Wow, there are 15 animation effects everywhere."

---

# 24. MOTION DESIGN RULES

Every animation must have a reason.

Motion should communicate:
- entering
- focusing
- revealing
- selecting
- transitioning
- completing

Use:
- transform
- opacity
- scale
- blur
- rotation
- controlled perspective

Avoid constant movement.

Do not animate everything simultaneously.

Use staggered timing.

Use natural easing and deceleration.

The site should feel calm and intentional.

---

# 25. REDUCED MOTION

Respect:

`prefers-reduced-motion`

If enabled:
- reduce card movement
- remove large orbit animations
- reduce parallax
- use shorter fades
- preserve functionality

Do not completely break the experience.

---

# 26. DATA ARCHITECTURE

The user will provide two datasets.

Do not assume their formats.

First inspect both.

Determine:
- how card images are identified
- how card names are represented
- how meanings are represented
- whether upright/reversed data exists
- whether major/minor arcana is represented
- whether suit/number exists
- whether symbolism/keywords exist

Then create a normalized internal model.

Example:

```js
{
  id: "the-fool",
  name: "The Fool",
  arcana: "major",
  suit: null,
  number: 0,
  image: "/tarot/the-fool.png",

  keywords: [
    "Beginnings",
    "Freedom",
    "Adventure"
  ],

  upright: {
    short: "...",
    meaning: "...",
    symbolism: "..."
  },

  reversed: {
    short: "...",
    meaning: "...",
    symbolism: "..."
  }
}
```

The exact fields should be adapted to the actual datasets.

The raw datasets should not be directly coupled to UI components.

---

# 27. IMAGE HANDLING

Use the supplied local card images.

Do not depend on remote image URLs for V1.

Optimize images where appropriate.

Avoid making the browser download unnecessarily huge images if a good optimized version can be generated.

However, preserve enough resolution for the large cinematic reveal.

Preload the first 12 prototype cards.

Consider preloading the next likely assets after the initial deck becomes visible.

Avoid visible image-loading delays during a card reveal.

---

# 28. COMPONENT ARCHITECTURE

Use reusable components.

Suggested structure:

```text
components/

  WelcomeScene
  DeckAwakening
  TarotDeck
  TarotCard
  CardReveal
  CardMeaning
  ReadingProgress
  ThreeCardReading
  ReadingSummary
  FarewellScene
  ParticleField
  Atmosphere
```

State can be managed through something like:

```text
useTarotReading
```

or an equivalent clean state architecture.

Suggested reading states:

```text
welcome
awakening
selecting
revealing
meaning
final-reveal
reading
summary
farewell
```

Adapt this architecture if the existing project already has a better pattern.

---

# 29. READING STATE

Maintain:

```text
availableCards
selectedCards
currentCard
currentStep
currentScene
```

Rules:
- Start with 12 available cards.
- Randomize the deck order when a new reading begins.
- Selecting a card removes it from available cards.
- Selected cards remain stored.
- User cannot select duplicates.
- Refresh/restart should create a fresh reading.
- Do not accidentally persist an old reading unless explicitly intended.

---

# 30. RESPONSIVE EXPERIENCE

Desktop should feel cinematic and spacious.

Tablet should preserve composition without making cards too small.

Mobile should NOT simply be a scaled-down desktop.

For mobile:
- optimize card grid
- increase touch target comfort
- reduce decorative elements if necessary
- preserve card artwork
- support swipe interactions
- avoid accidental page scrolling during swipe gestures

The card should remain the hero.

---

# 31. ACCESSIBILITY

Every interactive card needs:
- keyboard focus
- accessible label
- visible focus state

Buttons need meaningful labels.

Do not rely only on color to indicate selected/disabled cards.

Maintain readable contrast.

Provide image alt text.

Respect reduced-motion settings.

---

# 32. PERFORMANCE

Prioritize smooth animations.

Avoid unnecessary re-renders.

Do not animate expensive layout properties if transform/opacity can achieve the same result.

Use GPU-friendly transforms where appropriate.

Keep particle count reasonable.

Do not sacrifice 60fps for visual effects.

Check mobile performance.

The cinematic effect is valuable only if it remains smooth.

---

# 33. WHAT NOT TO BUILD IN V1

Do NOT add:
- login
- signup
- database
- backend
- payment
- admin panel
- user accounts
- social network
- AI API
- unnecessary API calls
- complex analytics
- huge settings panel

The goal is to make the **core experience excellent first**.

---

# 34. EXPANSION PLAN

Architecture should support:

### Phase 1

12 Major Arcana cards.

### Phase 2

22 Major Arcana cards.

### Phase 3

Complete 78-card Rider-Waite-Smith deck.

### Future possibilities

- upright/reversed cards
- different spreads
- daily reading
- love reading
- career reading
- different decks
- shareable reading
- saved readings
- sound design
- ambient music
- more sophisticated combined interpretations

Do not implement these unless requested.

---

# 35. IMPLEMENTATION ORDER

Follow this order:

1. Inspect both datasets.
2. Map the image dataset to the information dataset.
3. Verify all 12 prototype cards have valid images and data.
4. Create normalized tarot data.
5. Build WelcomeScene.
6. Build DeckAwakening.
7. Build TarotDeck.
8. Build card selection state.
9. Build cinematic CardReveal.
10. Implement dynamic image-color extraction.
11. Build CardMeaning.
12. Build second/third selection flow.
13. Build ThreeCardReading.
14. Build Combined Reading.
15. Build FarewellScene.
16. Optimize mobile experience.
17. Add accessibility/reduced-motion behavior.
18. Optimize image loading and animation performance.
19. Perform a complete visual polish pass.

Do NOT declare the project finished immediately after functionality works.

Spend a separate pass on:
- timing
- spacing
- typography
- shadows
- card scale
- transitions
- background atmosphere
- color extraction
- responsive behavior

---

# 36. DEFINITION OF DONE

V1 is complete only when:

- User can enter the experience naturally.
- Welcome screen feels atmospheric.
- Deck awakening feels cinematic.
- 12 cards arrange themselves beautifully.
- Cards feel physical and responsive.
- User can select exactly three cards.
- Duplicate selection is impossible.
- Selected cards are removed/retired smoothly.
- Each selected card receives a cinematic reveal.
- Artwork dynamically influences the environment.
- Card information is presented cleanly.
- Three cards become Past / Present / Future.
- Desktop navigation works.
- Mobile swipe interaction works.
- Combined reading feels cohesive.
- Farewell feels like a satisfying ending.
- Website works responsively.
- Reduced motion is respected.
- Console is clean.
- No unnecessary backend exists.
- Architecture can expand from 12 → 22 → 78 cards.
- Most importantly: **the result does not look AI-generated or like a generic template.**

---

# 37. FINAL INSTRUCTION

Build this with **taste**.

Do not optimize for number of features.

Optimize for:

> **“What does the user feel during this 30–60 second experience?”**

The cards are not merely UI elements.

They are the characters of the experience.

The transitions are not page navigation.

They are part of the story.

The color system is not decoration.

It should make each card feel like it changes the world around it.

The final result should feel like the user discovered a small mysterious interactive world on the internet.

Before finishing, review the entire experience from the perspective of a first-time user and remove anything that feels generic, unnecessary, noisy, or obviously machine-generated.

Start with the supplied 12-card dataset and build the experience completely before expanding the deck.
