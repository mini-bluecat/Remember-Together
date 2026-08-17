# Remember Together (記憶與我) — Design Spec

- **Date:** 2026-08-17
- **Status:** Approved design

## Purpose

A bilingual (English + 中文) website that helps families living with dementia. It is built mainly for **caregivers and family members**, with a separate section for the **person living with dementia**. This is a school final project.

## Audience

- **Primary:** caregivers & family members
- **Secondary:** the person living with dementia

## Non-goals

- Not a medical device; provides no medical advice (a disclaimer is shown).
- No backend, no user accounts, no cross-device data sharing.
- Data lives only in the user's own browser.

## Tech stack

- Plain HTML, CSS, and JavaScript (vanilla, no framework).
- Data saved in the browser with `localStorage`.
- Multi-page static site, deployable to GitHub Pages. No build step, no server.

## Site structure

| Page | Contents |
|------|----------|
| `index.html` — Home | Intro, language toggle, device/mode selector, large clear buttons to each section |
| `learn.html` — Learn | "What is dementia?", stages, communication tips, behaviour guide |
| `care.html` — Care tools | Questionnaire → plan, knowledge test, checklist, medication, routine planner, self-care |
| `memory.html` — Memory | "Today" board, custom photo cards, reminiscence gallery |
| `activities.html` — Activities | Mood quiz, writing practice, games, music |
| `emergency.html` — Emergency | Emergency info + resource directory |

Shared files: `css/styles.css`, `js/app.js` (navigation + toggles), `js/translations.js` (all text in both languages), `js/storage.js` (save/load helpers), and one small JS file per interactive feature.

## Features (24)

### Caregiver & family (main focus)
1. What is dementia? (static)
2. What to expect by stage (static)
3. Communication tips (static)
4. Behaviour guide (static)
5. Daily care routines (static)
6. Home safety checklist — editable, caregiver can add own items (interactive)
7. "What to do when…" search (interactive)
8. Daily routine planner (interactive)
9. Medication reminder template (interactive)
10. Resource directory (static)
11. Caregiver self-care (static)
12. Caregiver questionnaire — 15 questions → personalised daily plan (interactive)
13. Caregiver knowledge test — easy (interactive)

### Person living with dementia
14. "Today" board — clock, date, day, weather (interactive)
15. Custom photo memory cards — upload own photos + names/relationships (interactive)
16. Reminiscence gallery (interactive)
17. Writing practice — copy a sentence, write name/date (interactive)
18. "How do you feel today?" mini quiz — 5 questions (interactive)
19. Simple games — low-frustration matching & word games (interactive)
20. Music & memory — playlists / song suggestions (static or embedded)

### Whole site
21. Bilingual English + 中文 (build-in)
22. Dementia-friendly design — large fonts, high contrast, calm colours (build-in)
23. "Not medical advice" disclaimer (build-in)

### Emergency
24. Emergency info page (static)

## The 4 phases (built separately, in order)

1. **Foundation** — home page, navigation, language toggle (EN/中文), device selector, large-text mode, dementia-friendly base design, disclaimer.
2. **Reading pages** — all the static text pages: Learn (what is dementia, stages, communication, behaviour) + care guides (daily routines, self-care) + resource directory + emergency.
3. **Caregiver tools** — editable home safety checklist, medication reminder, "what to do when…" search, 15-question questionnaire → daily plan, knowledge test, daily routine planner.
4. **Memory & activities** — "Today" board, custom photo memory cards, reminiscence gallery, mood check (5 questions), writing practice, simple games, music.

## Bilingual system

One `translations.js` file holds every piece of text twice (English + 中文). A single language toggle swaps all text instantly using a `data-key` lookup. Content is written once, not duplicated per page.

## Data & saving

Each interactive feature saves to `localStorage` under its own key. Data survives page reloads and closing the browser, on that device only.

| Key | Stores |
|-----|--------|
| `rt.lang` | chosen language |
| `rt.mode` | chosen display device |
| `rt.largetext` | large-text on/off |
| `rt.checklist` | safety checklist items + checked state |
| `rt.meds` | medication reminders |
| `rt.questionnaire` | questionnaire answers |
| `rt.plan` | generated daily plan |
| `rt.knowledgeTest` | knowledge test result |
| `rt.photos` | uploaded photo memory cards (compressed) |
| `rt.gallery` | reminiscence gallery photos |
| `rt.feelings` | mood quiz entries |

Photos are stored as small compressed images to avoid exceeding the browser's size limit.

## Display modes & accessibility

- **Auto-responsive** — layout adapts to screen width.
- **Device selector** — manual Computer / Tablet / Phone switch.
- **"Large text" mode** — bumps font size and contrast for low vision.

All three live in the header on every page.

## Error handling

- Language toggle, device selector, and every save/load action fail gracefully (no blank pages, no broken buttons).
- If `localStorage` is unavailable or full, features still work for the current session without saving.

## Testing

Each phase is tested by opening the pages in a browser and checking:
1. Text switches language.
2. Data survives a reload.
3. Layout looks correct at phone / tablet / computer widths.
4. No console errors.
