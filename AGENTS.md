# Instructions for AI assistants

Read `README.md` first: it covers the folder structure and how to add a prototype or a variation. This file only adds what's easy to get wrong.

## Constraints

- Plain HTML, CSS and JavaScript. No build step, frameworks, packages or CDN links.
- Everything must work both opened from disk (`file://`) and on GitHub Pages. So no `fetch` of local files, no JavaScript modules, and relative links that name the file (`../001-.../index.html`, not `../001-.../`).
- Keep `.nojekyll`: without it GitHub Pages doesn't publish `_shared`.
- Never rename or renumber a published prototype's folder: it's part of its web address.

## Shared files

- `_shared` affects every prototype. After changing it, check all of them and the home page.
- Use `wireframe.css` before writing new styles. Move something into it only when a second prototype needs it; the idea being tested stays in its own folder.
- Colour rule: blue = clickable, dark = selected. Keep the look plain and grey, so the idea stands out.
- `prototypes.js` is the only list of prototypes: the home page and the related prototypes in the note come from it.
- The options for `instructions.js` are described at the top of `instructions-panel.js`. Update that comment and the README when they change.

## Each prototype

- It shows one idea. Leave out features that don't help someone try it.
- Start `index.html` with a comment: what the idea is, how it works and its known limits.
- All prototypes share one web address, so they share `localStorage` and tab names. Give each its own key prefix.
- `target` in a step should match only what the step asks for, so that one number turns green at a time.
- The I key hides the note. Don't use it for anything else.
- `used` in `variables.js` must match what the prototype really does. Reuse the names and values of other prototypes where they fit. Leave out what the design doesn't have, and don't list the same choice twice.
- Don't invent authors, sources or test results. Leave `author` and `basedOn` out if you don't know them, and check that links work.

## Before you finish

- Try it in a real browser, at desktop and phone widths: follow every step in the note, and check the console for errors.
- Don't commit or push unless asked. Pushing to `main` updates the live site.
