# AgileCards-JS

A lightweight, single-page flashcard app for learning Agile terminology.
Cards flip on tap to reveal definitions, advance automatically, and shuffle
on every page load. No frameworks — pure HTML, CSS, and JavaScript.

- **Live Demo:** https://cards.cloudshock.dev
- **Project Docs:** https://cloudshock.dev/cards/documentation/

---

## Project Structure

```
src/
├── index.html             # App shell and markup
├── about.html             # About page and project links
├── style.css              # All styles, animations, and theming
├── script.js              # Card logic, flip, shuffle, and progression
├── agile_flashcards.json  # Flashcard data (term + definition + read more URL)
├── card-front.jpg         # Background image for the question face
├── card-back.jpg          # Background image for the definition face
├── card-last.jpg          # Background image for the end screen
└── favicon.ico            # Site icon
```

---

## Features

- 9:16 portrait card sized for mobile screens
- Tap front face to flip and reveal the definition
- Tap back face to advance to the next card
- Cards shuffle into a random order on every page load
- Progress bar tracks how far through the deck you are
- "Read More" link on the back face opens the source in a new tab
- Completion screen with a restart button after the last card

---

## Running Locally

The app uses `fetch()` to load `agile_flashcards.json`, so it must be served
over HTTP — it will not work opened directly as a `file://` URL.

```bash
npx http-server ./src -p 8080
# Open http://localhost:8080
```

---

## Adding or Editing Cards

Edit `src/agile_flashcards.json`. Each card is an object with five fields:

```json
{
  "frontTitle": "Sprint",
  "frontHint": "A core Agile concept. Tap to see the definition.",
  "backTitle": "Sprint",
  "backDefinition": "A fixed-length iteration (usually 1–4 weeks) in which a team completes a set of work items.",
  "backUrl": "https://www.agilealliance.org/glossary/iteration/"
}
```

---

## Theming

Colors and backgrounds are controlled in `src/style.css`.
The back face and Read More link are styled to complement `card-back.jpg`
using a dark frosted glass overlay (`rgba(0,0,0,0.5)`) with cyan (`#00f5ff`)
and hot magenta (`#ff2d9b`) neon accents.
