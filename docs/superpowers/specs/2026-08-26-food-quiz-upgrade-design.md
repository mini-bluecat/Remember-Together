# Food Quiz Upgrade — Design Spec

- **Date:** 2026-08-26
- **Status:** Approved design
- **Applies to:** the "Food favourites quiz" on `quiz.html`, plus small related cleanup across the site

## Purpose

Upgrade the existing Food favourites quiz from a simple like/dislike survey into a more useful tool for caregivers: more foods and recipes, clearer step-by-step instructions with real times, a suggested meal plan (breakfast / lunch / dinner / snack), and a printable summary. Each recipe also gets a "Watch on YouTube" link.

This builds on the original feature spec (`2026-08-17-remember-together-design.md`) and the design system (`2026-08-17-design-system.md`). Tech constraints are unchanged: vanilla HTML/CSS/JS, no build step, `localStorage`, GitHub Pages.

## Audience & principles

- **Primary audience:** caregivers (they read the recipes, cook the meals, use the printable plan).
- **Secondary:** the person living with dementia (they tap the food ratings).
- **Keep it simple** — one recipe per meal slot by default; the full list below gives alternatives.
- **Dementia-friendly** — soft textures, easy-to-chew foods, big targets, calm warm palette.

## Decisions made (with the user)

| Question | Decision |
|----------|----------|
| Color palette | **Warm** — revert to the spec's **Navy / Coral / Teal / Slate** (the code had drifted to Royal Blue / Rose) |
| Main focus | The **food quiz** is the primary deliverable; the rest of the polish is kept light |
| More foods | Add **~20 foods** (17 → ~37) with matching recipes (13 → ~28) |
| Recipe clarity | Rewrite steps to be **precise** — real times and amounts (e.g. "soak the bread in warm milk for 5 minutes", "boil the noodles for 8–10 minutes") |
| Videos | **"Watch on YouTube" links** (open YouTube search for the dish), *not* embedded players |
| Meal plan | **1 recipe per slot** (breakfast / lunch / dinner / snack), auto-picked from what they like |
| Printable | **"Print / save"** button → `window.print()` with a print stylesheet |

## Current state (baseline)

The food quiz lives in `js/foodquiz.js`, wired into `quiz.html` under `#food` (`#food-start-wrap`, `#food-card`, `#food-result`). It currently has:

- **17 foods** — emoji + `{ en, zh }` label, rated one at a time as Love ❤️ / OK 🙂 / Don't like ✋ / Not sure 🤔, with Skip and Back.
- **13 recipes** — `{ name, uses, hint, time, steps }`; the result shows the top 4 recipes (ranked by liked foods, dropping any that use a disliked food) plus chips of liked/okay/disliked/unsure foods.
- Ratings saved to `localStorage` under `rt.foods`.

## Design

### 1. Content expansion

**Foods** — add ~20 more, grouped by category, keeping the existing `{ id, emoji, label: {en, zh} }` shape. Proposed additions (final list tuned during implementation, all bilingual):

- Fruits: mango 🥭, pear 🍐, papaya, watermelon 🍉, grapes 🍇
- Vegetables: pumpkin 🎃, sweet potato 🍠, spinach 🥬, corn 🌽, potato 🥔
- Proteins: tofu, pork, prawn 🍤
- Grains / carbs: oats, steamed bun (mantou), dumplings 🥟
- Snacks / drinks: yogurt, honey 🍯, custard 🍮

**Recipes** — add ~15 more to reach ~28. Every recipe (new and existing) gains one field:

- `meal` — one of `breakfast` | `lunch` | `dinner` | `snack` (for the meal plan).

The YouTube query is **derived**, not stored — see §4. Existing 13 recipes also get a `meal` tag assigned and their steps tightened.

### 2. Clearer recipes (precise steps)

- Each recipe's `steps` are rewritten with **concrete time and amount**: "soak the bread in warm milk for 5 minutes", "boil the noodles for 8–10 minutes until soft", "steam for 15 minutes until silky".
- Keep the dementia-friendly framing: soft textures, easy-to-chew, small portions, warm-not-hot.
- `time` stays the total cooking time (already shown as "⏱ time").

### 3. Meal plan output

The result view (currently `#food-result`) gains a **meal plan** above the recipe list:

- Four slots — **Breakfast / Lunch / Dinner / Snack** — each filled with **one** best recipe.
- Algorithm (reuses the existing `recommend()` scoring): rank recipes by liked foods (then "okay"), drop any recipe using a disliked food, then bucket by `meal` and pick the top recipe per slot.
- If a slot has no matching recipe, fall back to a simple suggestion built from liked foods (or a soft placeholder), never an empty box.
- The existing "recipes for you" list (top ~4, expandable steps) stays **below** the meal plan as alternatives.

### 4. "Watch on YouTube" link per recipe

- Each recipe card gets a small "Watch on YouTube" button → `https://www.youtube.com/results?search_query=<query>`.
- Query is **derived from `name` in the current language + a suffix**: `name.en + " recipe"` in EN mode, `name.zh + " 食譜"` in 中文 mode. No stored `video` field.
- Opens in a new tab (`target="_blank" rel="noopener"`). No embeds, no autoplay, nothing to break.

### 5. Printable summary

- A **"Print / save"** button in the result calls `window.print()`.
- A `@media print` stylesheet shows only the meal plan + the liked/disliked food summary; hides the header, nav, jumpnav, and all buttons.

### 6. Bilingual, accessibility, storage

- **Bilingual:** every new food/recipe name, step, and UI label ships in English + 中文. Food/recipe *content* stays inline in `foodquiz.js` (`{en, zh}`). UI *chrome* (buttons, headings, slot labels) uses new `data-i18n` keys in `translations.js`.
- **Accessibility:** buttons ≥44px, high contrast, calm warm palette, `prefers-reduced-motion` respected, focus-visible rings (already in the design system).
- **Storage:** unchanged — a single `rt.foods` key holds ratings. The meal plan is computed on the fly, so **no migration** and no new keys. Unrated (new) foods simply show as unrated.

## Files touched

| File | Change |
|------|--------|
| `js/foodquiz.js` | Expanded FOODS + RECIPES, `meal` + `video` fields, precise steps, meal-plan rendering, YouTube links, print button wiring |
| `js/translations.js` | New UI keys: meal-plan heading, Breakfast/Lunch/Dinner/Snack labels, "Print / save", "Watch on YouTube", fallback text |
| `css/styles.css` | `.meal-plan` / `.meal-slot` styles + `@media print` rules |
| `quiz.html` | Minor — print button + meal-plan container markup (or generated fully in JS) |

## Related cleanup (secondary, kept light)

- **Palette:** update `css/styles.css` tokens to the warm Navy / Coral / Teal / Slate values and reconcile the two spec docs (they currently disagree on the device-selector location).
- **Daily check-in:** `js/checkin.js` is built but orphaned — wire it into `activities.html` (section + script tag).
- **Commit:** commit the Phase 4 (Memory & Activities) work cleanly; gitignore the `tmp-*.png` files.

## Testing

Open `quiz.html` and check:

1. Rating works through all ~37 foods; progress shows `n / 37`.
2. Result shows the meal plan (Breakfast / Lunch / Dinner / Snack) with one recipe each; no empty slots.
3. "Watch on YouTube" opens the correct search in a new tab, and the query language follows the toggle.
4. "Print / save" shows only the meal plan + summary (print preview).
5. Language toggle swaps all new text (EN ↔ 中文).
6. Ratings persist across reload (`rt.foods`).
7. No console errors.
8. `activities.html` shows the daily check-in; the whole site still loads with the warm palette.

## Out of scope

- Embedded YouTube players (decided: links only).
- A backend, user accounts, or cross-device sharing.
- Auto-generating or hosting videos.
- Dark mode.
