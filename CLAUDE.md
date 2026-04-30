# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

**Pokémon Adivinanzas** — a Spanish-language Pokémon quiz game. Portfolio project. Pure vanilla HTML/CSS/JavaScript, no build system, no package manager, no framework.

The original monolithic file is [pokemon-quiz-v7_1.html](pokemon-quiz-v7_1.html). The refactored version splits it into [index.html](index.html) + `styles/` + `lib/` using ES modules.

## Running the app

ES modules require HTTP — open via a local static server, not by double-clicking:

```
npx serve .
```

Then open `http://localhost:3000`. VS Code Live Server also works.

## File structure

```
index.html          HTML shell + all screen markup
styles/
  globals.css       CSS variables, reset, body, canvas
  components.css    Screens, panels, buttons, nav controls, diff/gen grids, footer, media query
  audio.css         Volume bar, slider, toggle button
  game.css          Game layout, score tiers, answer grid, loading, gameover, flash overlay
lib/
  state.js          G (global state object), G_RANGES, Q_TYPES, CACHE
  api.js            api(), URL builders (purl/surl/artUrl/spriteUrl), translation helpers, rnd/shuffle/evoNames
  audio.js          BGM, SFX (Web Audio API), volume bar functions
  background.js     Pixel-art canvas IIFE (LCG seeded, reproducible layout)
  questions.js      Seven async question generators + GEN map
  game.js           Navigation, game flow, renderQ, answer, score tiers
  main.js           Entry point — exposes functions to window for inline onclick handlers
public/
  bgm.mp3           Background music (extracted from original base64 embed)
```

## Architecture

### Global state

`G` in [lib/state.js](lib/state.js) is a shared mutable object (imported by reference across all modules):

```
G = { screen, diff, score, answered, vol, soundOn, question, genRange, lastQ }
```

### Screen system

Six `<div class="screen">` elements (`s-menu`, `s-options`, `s-difficulty`, `s-generation`, `s-game`, `s-gameover`). `nav(id)` in [lib/game.js](lib/game.js) toggles the `active` class. `goBack()` uses a hard-coded transition map.

### Game flow

Menu → `startGame(diff)` → `s-generation` → `chooseGen(genKey)` → `s-game` → `nextQ()` loop → `s-gameover`. `retryGame()` restarts with the same `G.diff` and `G.genRange`.

### Question system

`Q_TYPES` maps difficulty to question type keys:
- **easy**: `image-to-name`, `name-to-image`
- **normal**: + `image-to-type`, `image-to-move`, `image-to-evolution`
- **hard**: + `nature`, `item`

`GEN` in [lib/questions.js](lib/questions.js) maps each key to an async generator. Each returns `{ leftType, question, options, correctIdx, imgUrl?, itemImgUrl?, isImgOpts? }`.

### PokéAPI integration

`api(url)` in [lib/api.js](lib/api.js) uses `CACHE` (Map) to deduplicate fetches. Spanish names come from the `names` array filtered to `language.name === 'es'`, with `cap(fallbackName)` as fallback. Sprite URLs: `artUrl(id)` for official artwork (left panel), `spriteUrl(id)` for 96×96 sprites (answer grid).

### Audio

BGM via `<audio id="bgm" src="public/bgm.mp3">`. SFX via Web Audio API (`AudioContext`). Both in [lib/audio.js](lib/audio.js). The `startBGM` listener in [lib/main.js](lib/main.js) fires once on first user click (browser autoplay policy).

### inline onclick handlers

ES modules don't pollute the global scope, so [lib/main.js](lib/main.js) explicitly assigns `window.nav`, `window.goBack`, etc. to make them available to the HTML's `onclick` attributes.

### Score tiers

CSS classes `tier-1` through `tier-4` on `#score-box`, applied at 10/20/30/40 points. `tier-4` uses a rainbow gradient animation.
