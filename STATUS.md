# STATUS — log of work done (newest first)

Append one entry per finished task: date · task · what changed · files · how verified.

## 2026-12-14 · Design system Stage 1, follow-up 2 — the last animation values (Claude Code)
Vlad's answers (14 Dec 2026) to the open questions of the follow-up below.
- **New in `motion.ts`, exact current values:** `splash` (`logoScaleFrom` 0.8, `sheenOpacity.dim` 0.35 / `.bright` 0.85, `sheenTravel` 0.5 of the screen width); `duration.logoPulse` 2000 and `logoPulse` (`from` 0.98, `to` 1.04); `tipWave` (`offset` 0 / 350 / 700 ms, `hop` rise −3 pt and scale 1.07); `swipe.friction` 2.
- **Uses:** `SplashScreen` (logo scale-in, sheen opacity and travel; the sheen layer width is now `1 + splash.sheenTravel`, still 1.5), `AnimatedMartiniIcon` (default `pulseDuration`, pulse scale), `TipCard` (`WAVE_OFFSET` and `HOP` constants gone), `CheckRow` (`friction`). No visual or behaviour change.
- Two values go a little beyond the list in the answer, both from the same open question: the sheen travel (0.5) and the tip `HOP` (−3 / 1.07). They sit next to the listed ones, so they moved together.
- Guard: the second check in `noRawValues.test.ts` also catches a fractional `Animated.Value(…)` or `toValue`, a numeric default `…Duration` prop, `friction`, `width * n` and `*OFFSET*` / `*HOP*` constants. Checked on a throwaway file with one line of each (all six reported; file removed). `tokens.test.ts` pins the new tokens.
- **Decisions recorded, no code change:** both press springs stay (`spring.press.tab`, `spring.press.favourite` — two different controls); Surprise with 5–6 tags stays an open design item; the white frame after the splash is not fixed here — logged in `TASKS.md` → "Next release (after 1.2) — bugs" with the cause.
- **Not touched, on Vlad's instruction:** `src/onboarding/CoachOverlay.tsx` — the next task rewrites the tour highlight and moves `HOLE_PAD`, `GAP`, `CARET`, `RING_RADIUS`, `PULSE_SPREAD`, `EDGE_TOP`, `EDGE_BOTTOM` into the theme. The guard does not look at those names yet.
- Files: `src/theme/motion.ts`, `src/theme/__tests__/tokens.test.ts`, `src/__tests__/noRawValues.test.ts`, `src/screens/SplashScreen.tsx`, `src/components/AnimatedMartiniIcon.tsx`, `src/components/TipCard.tsx`, `src/components/CheckRow.tsx`, `TASKS.md`, `TESTING.md` (§ 11), `CLAUDE.md` (commit list in Current status), `STATUS.md`.

**Verify**
```
$ npx tsc --noEmit
(no output)
$ npx jest
Test Suites: 20 passed, 20 total
Tests:       184 passed, 184 total
$ grep -rEn "<the Stage 1 pattern, the same command as in the 5/5 entry below>" src --include=*.ts --include=*.tsx | grep -v "^src/theme/" | grep -v __tests__
src/navigation/StackNavigator.tsx:21:          elevation: 0,
src/navigation/StackNavigator.tsx:22:          shadowOpacity: 0,
src/components/ShareCard.tsx:52:            style={{ fontSize: s(M.tags.fontSize), lineHeight: s(M.tags.lineHeight), marginTop: s(M.tags.marginTop), color: K.tags, fontWeight: '500' }}
$ grep -rEn "<the follow-up pattern: RAW_PROP in noRawValues.test.ts>" src --include=*.ts --include=*.tsx | grep -v "^src/theme/" | grep -v __tests__ | grep -v "^src/components/icons/"
(no output)
```
- Simulator (iPhone 17, iOS 26.5, Expo Go, light), fresh start on a clean bundler cache, eight frames through the start: splash with the logo and the sheen as before → the white frame (`16-white-frame-after-splash.png` in `~/Desktop/mocktail-tokens/`, the bug in `TASKS.md`) → Home. About opens, the three tip cards render (no prices in Expo Go). No errors in the Metro log.
- Not checked in the simulator: the tip icons' hop and the logo pulse in motion (stills only), and the swipe on a shopping-list row (`CheckRow`, a Pro screen). Values are unchanged and pinned by tests; TESTING.md § 11 has the phone check.
- `design/tokens` pushed to `origin` after this commit (no force). Not merged into `release/1.2`, no build.

**Open questions**
1. Design item (kept): Surprise with five or six tags — the sticky photo + title card take a little over half the screen.
2. Raw numbers the guard still does not look at, for a later stage if wanted: `CoachOverlay` constants (next task); `BottomSheet` `DISMISS_DISTANCE` 80 and `DISMISS_VELOCITY` 0.5 (gesture thresholds); `TipCard` loop steps 0.6 / 0.68 / 0.77 and the logo bubble fractions and viewBox numbers in `AnimatedMartiniIcon` (keyframe positions and glyph geometry); `RandomScreen` `TITLE_CARD_ESTIMATE` 92; the splash sheen's gradient direction points.

## 2026-12-14 · Design system Stage 1, follow-up — tokens for the values that had none (Claude Code)
Vlad's answers (14 Dec 2026) to the open questions of commit 5/5.
- **Dimming (visual, approved):** Add Recipe "Save Recipe" while saving 0.6 → `opacity.disabled` (0.5); `RecipeCard` press 0.9 → `opacity.pressed` (0.8).
- **Press springs, exact values:** new `spring` in `motion.ts`. The code had two different springs, so `spring.press` has two variants: `spring.press.tab` (scale 0.85, speed 40, bounciness 8; tab bar buttons) and `spring.press.favourite` (scale 0.8, speed 40, bounciness 12; the heart on a recipe card).
- **Splash timings, exact values:** `duration.splashMinVisible` 2200, `splashFadeOut` 400, `splashLogoIn` 500, `splashSweep` 1300, `splashLogoPulse` 800; the `*_MS` constants in `SplashScreen.tsx` are gone.
- **Photo scrim:** `sizes.scrimFade` 56 (`PhotoScrim` height = top inset + `sizes.scrimFade`).
- **Icon sizes passed by a screen or a component, named by role, exact values:** `sizes.icon.tab` 24 (the four tab bar icons), `sizes.icon.back` 24 (Surprise back arrow), `sizes.icon.remove` 16 (the × on Add Recipe ingredient and step rows). The letter scale `xs`…`xxl` is untouched. Default `size` / `strokeWidth` props and SVG stroke widths inside `src/components/icons/` stay exceptions.
- `RecipeCard`: the local fade value `opacity` is now `photoOpacity` (it hid the `opacity` token).
- Guard: `noRawValues.test.ts` has a second check for what the task's grep does not see: `size={n}` / `strokeWidth={n}` outside `components/icons`, `activeOpacity={0.x}`, `opacity: … 0.x`, `speed:` / `bounciness:` numbers, `*_MS = n`. Checked that it fails on a throwaway file with each of them (file removed). `tokens.test.ts` pins every new token.
- `CLAUDE.md` → Current status: the `design/tokens` line added (Vlad's ok, 14 Dec 2026).
- Decisions recorded, no code change: `colors.description` stays until Stage 3 (it goes together with its Figma variable); Surprise with 5–6 tags stays an open design item.
- Files: `src/theme/motion.ts`, `src/theme/spacing.ts`, `src/theme/__tests__/tokens.test.ts`, `src/__tests__/noRawValues.test.ts`, `src/components/PhotoScrim.tsx`, `src/components/RecipeCard.tsx`, `src/navigation/TabNavigator.tsx`, `src/screens/AddRecipeScreen.tsx`, `src/screens/RandomScreen.tsx`, `src/screens/SplashScreen.tsx`, `TESTING.md` (§ 11), `CLAUDE.md`, `STATUS.md`.

**Verify**
```
$ npx tsc --noEmit
(no output)
$ npx jest
Test Suites: 20 passed, 20 total
Tests:       179 passed, 179 total
$ grep -rEn "<the Stage 1 pattern, the same command as in the 5/5 entry below>" src --include=*.ts --include=*.tsx | grep -v "^src/theme/" | grep -v __tests__
src/navigation/StackNavigator.tsx:21:          elevation: 0,
src/navigation/StackNavigator.tsx:22:          shadowOpacity: 0,
src/components/ShareCard.tsx:52:            style={{ fontSize: s(M.tags.fontSize), lineHeight: s(M.tags.lineHeight), marginTop: s(M.tags.marginTop), color: K.tags, fontWeight: '500' }}
$ grep -rEn "\b(size|strokeWidth)=\{[0-9]|activeOpacity=\{0?\.[0-9]|\bopacity:[^,}]*\b0?\.[0-9]|\b(speed|bounciness):\s*[0-9]|_MS\s*=\s*[0-9]" src --include=*.ts --include=*.tsx | grep -v "^src/theme/" | grep -v __tests__ | grep -v "^src/components/icons/"
(no output)
```
- Simulator (iPhone 17, iOS 26.5, Expo Go, light): fresh start with a clean bundler cache — splash (gradient, sheen, logo) → Home; tab bar icons, a recipe card, Surprise (back arrow, scrim over the photo) and Add Recipe (× buttons) render as before, no errors in the Metro log. Springs, the pressed dimming and the saving state are not visible in a still screenshot: TESTING.md § 11.
- Backup: `design/tokens` pushed to `origin` as a new branch after this commit (Vlad's one-off ok; the push rule in CLAUDE.md is unchanged). Not merged into `release/1.2`, no build.

**Open questions**
1. Design item (kept): Surprise with five or six tags — the sticky photo + title card take a little over half the screen.
2. (Answered 14 Dec 2026: keep both, they are two different controls.) Two press springs: `spring.press.tab` and `spring.press.favourite` differ (0.85 / 8 against 0.8 / 12). Kept exact, as asked. One spring for both in a later stage?
3. (Resolved 14 Dec 2026: tokens in `motion.ts`, see follow-up 2 above.) Still raw, not covered by the answers: the splash keyframes (logo scale 0.8 → 1, sheen opacity 0.35 ↔ 0.85, sheen travel of half a screen width); `AnimatedMartiniIcon` default `pulseDuration = 2000` (not used now: the header switches the pulse off, the splash passes its own) and its scale 0.98 ↔ 1.04; in 1.2 components `TipCard` `WAVE_OFFSET` 0 / 350 / 700 ms and `HOP`, `CheckRow` swipe `friction={2}`. Tokens, or exceptions?
4. (14 Dec 2026: not fixed on this branch; logged in `TASKS.md` as a bug for the next release.) Seen while checking, not from this change (`App.tsx` is as on `release/1.2`): after the splash fades out there is a white frame before Home appears — the splash fades to transparent over a white root and the app mounts only then. Worth a look in a later stage (dark theme especially).

## 2026-12-14 · Design system Stage 1, follow-up — Add Recipe step circle centred (Claude Code)
- Vlad's answer to open question 1 below ("Так, відцентруй"): the step number circle is centred on the first line of its field again. `stepCircle.marginTop`: `spacing.s` (8) → `(sizes.input - sizes.stepNumber) / 2` (14), the same rule as the remove button beside it.
- New test `src/__tests__/addRecipeStepRow.test.ts`: the first text line of a field is centred in `sizes.input` (hairline + `spacing.sm` + half of `type.body.lineHeight` = 24), and the circle and the remove button are both centred on it.
- Files: `src/screens/AddRecipeScreen.tsx`, `src/__tests__/addRecipeStepRow.test.ts` (new), `TESTING.md` (§ 11, Add Recipe sizes item), `STATUS.md`.
- Verified: `npx tsc --noEmit` clean; `npx jest` 172/172 in 20 suites; the Stage 1 verify grep still returns only the three exceptions. Simulator (iPhone 17, iOS 26.5, Expo Go), light and dark: circle, first placeholder line and the remove button share one centre line; with a two-line placeholder the circle stays on the first line. Screenshots `14-add-recipe-steps-centred-light.png`, `15-add-recipe-steps-centred-dark.png` in `~/Desktop/mocktail-tokens/`.
- Not pushed, no build.

## 2026-12-10 · Design system Stage 1, commit 5/5 — shadows, motion, cleanup (Claude Code)
- New: `shadows.card` (offset 0/2, opacity 0.1, radius 4, elevation 3) and `duration.cardFade` (400). `RecipeCard`: fade → `duration.cardFade`, favourite button → `shadows.card`. Surprise: title card and the two content cards → `shadows.card` (the title card's heavier 0/10 · 15 shadow is gone), round buttons on the photo → `shadows.segment` (approved, same as the float buttons of `RecipeDetailsScreen`). Shadow colour everywhere = `colors.shadow`.
- Cleanup: `colors.activeBadgeBG` → `colors.brand` (8 uses) and `colors.mainBtn` → `colors.textMuted` (3 uses), same values in both themes; both keys deleted from `ThemeColors` and both palettes.
- One import path: 31 files that imported `theme/colors`, `theme/spacing`, `theme/typography` or `theme/motion` now import from `src/theme`; the comment asked for is at the top of `src/theme/index.ts`. `ShareCard.tsx` and `ShareCardSheet.tsx` still import `theme/shareCard` (print asset, not part of the index, out of scope).
- New test `src/__tests__/noRawValues.test.ts`: the verify grep below as a jest test with the exceptions as an allow-list, plus "no deep theme import" and "the two 1.1 keys are gone". Checked that it fails on a throwaway file with `padding: 5` and `'#fff'` (file removed). `tokens.test.ts` pins the new shadow and motion values.
- Files: `src/theme/spacing.ts`, `motion.ts`, `colors.ts`, `index.ts`, `src/theme/__tests__/tokens.test.ts`, `src/__tests__/noRawValues.test.ts` (new), `src/components/RecipeCard.tsx`, `Badge.tsx`, `SearchBar.tsx`, `src/navigation/TabNavigator.tsx`, `src/screens/RandomScreen.tsx`, `AddRecipeScreen.tsx`, the 31 import-only files, `TESTING.md` (§ 11).

**Stage 1 exceptions (raw values that stay in UI code)**
- Zero: `minWidth: 0`, `top` / `left` / `right` / `bottom: 0`, `marginBottom: 0` (a zero is "none", not a design value).
- `StackNavigator`: `elevation: 0`, `shadowOpacity: 0` (switch the native header shadow off).
- `ShareCard.tsx`: scales the metrics of `theme/shareCard.ts` (print asset, out of scope).
- Icons: their default `size` and `strokeWidth` props, and the `strokeWidth` values inside the 1.1 glyphs — the glyphs' own geometry.
- Layout ratios and arithmetic: `flex: 1` / `flex: 2`, `aspectRatio`, `/ 2`, `* 2`, `index + 1`.
- Surprise: `TITLE_CARD_ESTIMATE = 92`, the first-frame guess of the sticky header height that `onLayout` replaces.

**1.1 colour keys still in use, for Stage 3** (uses outside `src/theme`, grep `colors.<key>`): `title` 61 (24 files), `subtitle` 52 (23 files), `badgeBorder` 18 (StackNavigator, TabNavigator, AddRecipe, RecipeDetails, Surprise, SearchBar, RecipeCard, Chip, Badge), `iconBG` 14 (12 files), `categoryTitle` 9 (About, Paywall, RecipeDetails, Home, SectionTitle, BarSummaryCard, BarStarterCard, icons), `badgeBG` 5 (RecipeDetails, Surprise, Chip, Badge, RecipeCard), `badgeTitle` 4 (RecipeDetails, Surprise, Chip, Badge), `favoriteHeart` 3 (RecipeDetails, Favourites, RecipeCard), `searchPlaceholder` 2 (AddIngredientsSheet, SearchBar), `text` 1 (Badge), `description` 0.

**Verify**
```
$ npx tsc --noEmit
(no output: clean)

$ npx jest
Test Suites: 19 passed, 19 total
Tests:       169 passed, 169 total
Snapshots:   0 total

$ grep (verify)
src/navigation/StackNavigator.tsx:21:          elevation: 0,
src/navigation/StackNavigator.tsx:22:          shadowOpacity: 0,
src/components/ShareCard.tsx:52:            style={{ fontSize: s(M.tags.fontSize), lineHeight: s(M.tags.lineHeight), marginTop: s(M.tags.marginTop), color: K.tags, fontWeight: '500' }}
```
The three grep lines are the expected exceptions. (The grep does not match the icons' default `size` / `strokeWidth` props, so they do not appear.)
- Simulator: iPhone 17, iOS 26.5, Expo Go 54.0.7, 9:41. No red screen or Metro error. `expo start --ios` could not find the Simulator app ("Can't determine id of Simulator app"); started with `expo start -c` and opened `exp://127.0.0.1:8081` instead.
- While editing, Fast Refresh remounted the onboarding provider with its start-up state, so the "What's new in 1.2" card came back once. After closing Expo Go and opening the project again the card and the hints stay dismissed: the saved tour state is intact (dev-only effect, no code change).
- **Screenshots: `~/Desktop/mocktail-tokens/`** — `01`–`03` Surprise light (top, bottom, steps), `04`–`05` Surprise dark, `06`–`07` Add Recipe light (top, bottom), `08`–`09` Add Recipe dark, `10`–`11` Favourites light / dark, `12`–`13` the tab bar cropped from `10` / `11`.
- Not pushed, no build, `app.json` untouched. `TASKS.md` has no entry for this stage, so nothing was ticked. CLAUDE.md "Current status" does not mention `design/tokens` yet — text proposed in the chat, not edited.

**Open questions**
1. (Resolved 14 Dec 2026: centred, see the entry above.) Add Recipe: the step number circle (now 20) keeps `marginTop: spacing.s` as the inventory says, and sits about 6 pt above the first text line of its field (`09-add-recipe-dark-bottom.png`). At 28 it was centred on that line. `(sizes.input - sizes.stepNumber) / 2` (14) centres it again, the same way the remove button is centred. Not changed without Vlad's yes.
2. (Resolved 14 Dec 2026: tokens added, see the follow-up entry above.) Values outside the inventory with no token of that value, left as they are: tab bar icons `size={24}`, Surprise back arrow `size={24}` (the shuffle icon next to it is now 26), Add Recipe `XIcon size={16}`; Add Recipe Save `opacity: saving ? 0.6 : 1` (`opacity.disabled` is 0.5); `RecipeCard` `activeOpacity={0.9}`; press springs in `RecipeCard` and `TabNavigator` (`toValue` 0.8 / 0.85, `speed` 40, `bounciness` 8 / 12); `PhotoScrim` height `insets.top + 56`; splash timings (`MIN_VISIBLE_MS` 2200, `FADE_OUT_MS` 400, `LOGO_IN_MS` 500, `GRADIENT_SWEEP_MS` 1300, `LOGO_PULSE_MS` 800) and its opacity and scale steps; `AnimatedMartiniIcon` `pulseDuration = 2000` and scale 0.98 ↔ 1.04. Snap to a token, add a token, or keep as exceptions?
3. (Answered 14 Dec 2026: it stays until Stage 3 and goes together with its Figma variable.) `colors.description` has no use left. Delete it in Stage 3 with the other 1.1 keys?
4. (Answered 14 Dec 2026: no change now, kept as a design item.) Surprise with five or six tags: the sticky photo + title card take a little over half the screen (it was more with the 380 photo). Design call for a later stage.

## 2026-12-10 · Design system Stage 1, commit 4/5 — spacing and sizes (Claude Code)
- New in `spacing.ts` → `sizes`: `cardPhoto` 180, `tabBar` 80, `listBottomInset` 100, `titleCardOverlap` 40, `splashLogo` 100 (values pinned in `tokens.test.ts`).
- Approved visual changes: Surprise photo 380 → `recipePhoto` (300), bottom padding 110 → `listBottomInset`, step circle 24 → `stepNumber` (20), buttons 52 → `button` (48), tag chip = the tag badge of `RecipeDetailsScreen` (`tagBadge` high, `spacing.sm` sides); Add Recipe bottom padding 60 → `listBottomInset`, input padding 14 → `spacing.m`, photo buttons 10 → `spacing.s`, "Add …" buttons 14 → `spacing.sm`, step circle 28 → `stepNumber`, Save = `sizes.button` high instead of 16 of padding; tab bar bottom padding 10 → `spacing.s`.
- **Shuffle icon (decided by screenshot):** `sizes.icon.xxl` (26). It sits in the 48 button with about 11 pt of room on each side, so the fallback `xl` (22) was not needed.
- Outside the inventory, exact matches only, no visual change: `activeOpacity={0.8}` → `opacity.pressed` (Badge, Surprise ×4, Add Recipe Save); icon sizes 18 → `sizes.icon.m`, 20 → `sizes.icon.l` (RecipeCard, SearchBar, Surprise, Add Recipe); every `24` / `48` of the logo in `AnimatedMartiniIcon` → `sizes.logo` (the inventory named two of the five lines); Add Recipe step remove button `marginTop: 2` → `(sizes.input - sizes.tile) / 2` (it centres the 44 button on the 48 field).
- Surprise: the first-frame header height `useState(460)` → `sizes.recipePhoto + TITLE_CARD_ESTIMATE` (92), so the first frame still matches the shorter photo. It is a layout guess that `onLayout` replaces, not a design value — listed under exceptions in commit 5.
- Files: `src/theme/spacing.ts`, `src/theme/__tests__/tokens.test.ts`, `src/components/RecipeCard.tsx`, `Badge.tsx`, `SearchBar.tsx`, `AnimatedMartiniIcon.tsx`, `src/navigation/TabNavigator.tsx`, `src/screens/RandomScreen.tsx`, `AddRecipeScreen.tsx`, `FavouritesScreen.tsx`, `SplashScreen.tsx`, `TESTING.md` (§ 11).
- Verified: `npx tsc --noEmit` clean; `npx jest` 161/161 in 18 suites; the spacing and size part of the verify grep returns nothing; Expo Go on the iPhone 17 simulator: splash, Home and Surprise (top and bottom) render without errors.

## 2026-12-10 · Design system Stage 1, commit 3/5 — radius and borders (Claude Code)
- Every `borderRadius` literal → `radius.card` / `control` / `group` / `pill`; every `borderWidth: 1`, `borderTopWidth: 1`, `borderBottomWidth: 1` → `sizes.hairline`.
- Approved visual change: Add Recipe inputs, photo buttons, remove buttons, "Add …" buttons and Save 8 → `radius.control` (12). Surprise tag chip 16 → `radius.pill` with a hairline border. Everything else keeps its look (16 = `card`, 12 = `control`, 14 = `group`, circles = `pill`; `Badge` 20 → `pill` is the same shape at its height).
- Files: `src/components/RecipeCard.tsx`, `Badge.tsx`, `SearchBar.tsx`, `src/navigation/TabNavigator.tsx`, `StackNavigator.tsx`, `src/screens/RandomScreen.tsx`, `AddRecipeScreen.tsx`, `TESTING.md` (§ 11).
- Verified: `npx tsc --noEmit` clean; `npx jest` 158/158 in 18 suites; the radius and border part of the verify grep returns nothing.

## 2026-12-10 · Design system Stage 1, commit 2/5 — type (Claude Code)
- Every `fontSize` / `fontWeight` / `lineHeight` literal in UI code is now a `type.*` style. Approved visual changes: Surprise title 22 bold → `titleL` (24/30/700), subtitle 15 → `bodyS`, section titles 17/700 → `titleS` (16/22/600), list text 15 → `body` (16), step number 13 bold → `pill` (11/14/600), "Back" link 15 → `label`; Add Recipe labels 14/600 → `label` (14/18/500), photo buttons 15 → `label`, "Add …" buttons 16/500 → `button` (600), step number 14 bold → `pill`, Save 16 bold → `button`; stack header title bold → `titleS` (the header is hidden on every screen today).
- No size change, only a line height added by the token: `RecipeCard` title (`titleM`), `Badge` (`label`), `SearchBar` and the Add Recipe fields (`body`), tab labels (`caption`), Favourites count (`bodyS`). `RecipeCard` subtitle `minHeight` = `type.bodyS.lineHeight`.
- Files: `src/components/RecipeCard.tsx`, `Badge.tsx`, `SearchBar.tsx`, `src/navigation/TabNavigator.tsx`, `StackNavigator.tsx`, `src/screens/RandomScreen.tsx`, `AddRecipeScreen.tsx`, `FavouritesScreen.tsx`, `TESTING.md` (§ 11). These files now import from `src/theme` (the index), not from `theme/spacing` or `theme/typography`.
- Verified: `npx tsc --noEmit` clean; `npx jest` 158/158 in 18 suites; the font part of the verify grep leaves only `ShareCard.tsx:52` (reads `shareCard.ts` metrics, out of scope).

## 2026-12-10 · Design system Stage 1, commit 1/5 — colours (Claude Code)
- Branch `design/tokens` off `release/1.2` (`3db6707`); not pushed. Mode A (snap to the existing 1.2 scale).
- New in `colors.ts` (both themes, same values): `splashGradient`, `splashBubbles`, `photoBackdrop`.
- Icons (`icons/index.tsx`, 24 icons; `barIcons.tsx` `outline`): `color` has no hex default any more; left out, the icon reads the theme (`textMuted`; `ShareIcon` → `categoryTitle`; `MartiniIcon`, `ArrowLeftIcon`, `DotsIcon`, `MoonIcon`, `SunIcon` → `onGradient`). `MoonIcon`/`SunIcon` were not in the inventory (default `'white'`, both unused); same pattern. `AnimatedMartiniIcon` default → `onGradient`.
- `StackNavigator` read the static light palette; now `useTheme()`, header background `colors.background`.
- `PhotoScrim` → `[colors.scrim, 'transparent']`. `SplashScreen` → `lightColors.splashGradient` / `splashBubbles` / `onGradient` (read directly: the splash sits outside `ThemeProvider`).
- Surprise: `#ffffff` → `colors.onBrand`, `#000` → `colors.shadow`, tag chip colours → `badgeBG` / `badgeBorder` / `badgeTitle` (its type, radius, border and size follow in commits 2–4). Add Recipe: `colors.onBrand`, `colors.photoBackdrop`. `RecipeCard`: `colors.shadow`.
- Files: `src/theme/colors.ts`, `src/theme/__tests__/tokens.test.ts` (new), `src/components/icons/index.tsx`, `src/components/icons/barIcons.tsx`, `src/components/AnimatedMartiniIcon.tsx`, `src/components/PhotoScrim.tsx`, `src/components/RecipeCard.tsx`, `src/navigation/StackNavigator.tsx`, `src/screens/SplashScreen.tsx`, `src/screens/RandomScreen.tsx`, `src/screens/AddRecipeScreen.tsx`, `TESTING.md` (§ 11).
- Verified: `npx tsc --noEmit` clean; `npx jest` 158/158 in 18 suites; no hex or `rgba(` left outside `src/theme` (grep).

## 2026-11-09 · Raw App Store frames for 1.2 (Claude Code)
- 16 PNG, 1320 × 2868, RGB without alpha, in `~/Desktop/mocktail-1.2-store/en/` and `/uk/` (`01-home` … `08-about-dark`): iPhone 17 Pro Max, Expo Go, 9:41, DEV "Everything" on, light (07, 08 dark); no code changed. Notes: 08's tip cards show "—" (no StoreKit in Expo Go); 07's name and description come from "Show an example" in both languages (Cyrillic cannot be typed into the simulator).

## 2026-10-22 · 1.2 build 8 — uploaded to TestFlight, not submitted for review (Claude Code)
- Vlad's answers to the task-12 questions: `.env.example` deleted; CLAUDE.md updated with the proposed text (bundled catalogue, no `src/api`, no key bullet); the placeholder stays as built (`assets/recipe-placeholder.jpg` unchanged, no new file from Cowork); build number 8. Commit `071f02a`.
- Vlad's ok in the chat ("Ок на збірку 8 … eas submit, ок на нього теж"). `npx eas-cli@latest build --platform ios --profile production --non-interactive`: **finished**, version **1.2.0**, build **8** (incremented from 7), commit `071f02a`.
  - Build: https://expo.dev/accounts/filon-experience-design/projects/mocktail-finder/builds/2cb664c3-fdd7-4190-8065-f1f17af95dcb
- `eas submit --platform ios --id 2cb664c3-… --non-interactive`: **uploaded** to App Store Connect. Submission: https://expo.dev/accounts/filon-experience-design/projects/mocktail-finder/submissions/ea0f31af-1381-4e1b-806d-9cc4281f6150
- Not submitted for review. Build 8 = everything since build 7: tip jar copy (no city), offline catalogue (task 12), credit line, placeholder.
- The build log shows EAS still loads `EXPO_PUBLIC_COCKTAILDB_API_KEY` from the project's "production" environment; the code does not read it, so it is not in the app. Vlad can delete it on expo.dev.
- **Next:** Apple processing (email), then TESTING.md on the phone — especially § 0 airplane mode (incl. a first launch in airplane mode), § 3 tips, § 5 own recipe without a photo and catalogue favourites after the update, § 7 the credit line.

## 2026-10-22 · 1.2 task 12 — STOPPED before build 9 (Claude Code)
**Report for Vlad.** Task 12 bullets 1–5 are done, one commit each: `a6a4ee2` (12.1 bundled catalogue), `47fbf95` (12.2 API, cache, loading states, key removed), `429e075` (12.3 placeholder), `ba456bb` (12.4 credit line), `1aa93fb` (12.5 offline tests). Bullet 6 checked: no file of collections, purchases, the tour or translations changed (`src/data/packs`, `packPhotos`, `assets/packs`, `src/purchases`, `src/onboarding`, `src/data/uk`, `localizeRecipe`); the dictionaries gained only `aboutCredit`. Nothing built or uploaded.
- Checks: `npx tsc --noEmit` clean; `npm test` 155/155 in 17 suites; the iOS bundle builds.
- **Screenshots: `~/Desktop/mocktail-1.2-offline/`** — SE, light, English and Ukrainian: `1-home` (top), `1b-home-catalogue` (the bundled drinks), `2-recipe` (Afterglow: ingredients and steps at once), `3-about-credit`, `4-store-unreachable` (the paywall's "App Store is not reachable" — the only offline message left). Plus `SE-en-dark-own-recipe-placeholder.png` (12.3). Expo Go, so purchases always show the unreachable state.
- **Airplane mode itself is not in the screenshots:** the simulator uses the Mac's network, and switching that off is a system setting I do not change. Evidence instead: the offline tests run with `fetch` failing on any call; the code scan finds no web address the app loads; on the simulator the app's process holds one connection to Google, and Expo Go holds the same one with no project open (Expo Go's own, not ours). The real check is TESTING.md § 0 on the phone (TestFlight), including a first launch in airplane mode.
- Open questions:
  1. `.env.example` now documents only the removed key. Delete it? (`.env.local` untouched, as asked.) The `EXPO_PUBLIC_COCKTAILDB_API_KEY` variable on expo.dev is no longer read; Vlad can remove it there.
  2. CLAUDE.md still describes `src/api` (code map, start-up `Promise.all`, the key bullet in Commands). A text change is proposed in the chat; not edited without Vlad's yes.
  3. The placeholder is built from our photos (12.3); keep it, or should Cowork draw one?
  4. **Build number:** EAS's last iOS build is 1.2.0 (7) (`eas build:list`, read-only). The next build auto-increments to **8**, not 9. If it must be 9, the remote counter has to be set first (`eas build:version:set`) — Vlad's call; numbers are never reused either way.
- **Next, only after Vlad's ok:** `npx eas-cli@latest build --platform ios --profile production --non-interactive` → the next build (8 by default, see 4). Then TESTING.md on the phone, then `eas submit` with a separate ok.
- Local only: Metro runs in the background for the simulator (stopping it gives the red "No script URL" screen in Expo Go).

## 2026-10-22 · 1.2 task 12.5 — offline tests and TESTING.md (Claude Code)
- New `src/__tests__/offline.test.ts` (9), with `fetch` replaced by one that fails the test:
  - a new store holds the 58, each with ingredients, steps, tags and a bundled photo; no fetch;
  - search by English name, Ukrainian name («афтер» → Afterglow) and ingredient; category tags (Iced, Hot, Citrus, Creamy, Coffee; 12780 keeps Hot) and the Lime chip find drinks; My Bar with lime + mint + soda finds drinks; servings ×2 on Afterglow → "2 parts Grenadine" / «2 частини Гренадин»;
  - the old details caches (`/v1`, `/v2`) are removed by `removeOldCaches`;
  - code scan of `src` (tests excluded) and `App.tsx`: no TheCocktailDB or Unsplash domain, no `fetch(` / `XMLHttpRequest` / `WebSocket`, no `uri: 'http…'` image. Checked that the scan fails when an address is planted (reverted).
- Together with 12.1 (`catalogue.test.ts`, 8: ids, names, ingredients, measures and tags = the API; chips; My Bar keys; every measure scales) and 12.3 (`recipeImage.test.ts`) this covers the task's list. 155/155 in 17 suites.
- TESTING.md § 0: the airplane-mode item (Vlad's wording) + a first launch after install in airplane mode. The catalogue-loading items went in 12.2 (§ 1 offline error line, § 4 Surprise "Try again", § 5 "details load again"). § 3's airplane item is about purchases and stays.
- Files: `src/__tests__/offline.test.ts`, `TESTING.md`. Verified: `tsc` clean, tests 155/155 in 17 suites.

## 2026-10-22 · 1.2 task 12.4 — TheCocktailDB credit in About (Claude Code)
- There was no credit line in the app (the 1.2 handoff had removed the old "credits" row), so nothing to de-duplicate. New key `aboutCredit`: EN "Free catalogue recipes: TheCocktailDB" / UK «Рецепти безкоштовного каталогу: TheCocktailDB», verbatim; COPY_EN_UK.md → new section "Build 9 (Vlad, 22 Oct) — offline catalogue".
- About: one `Text` right under the version line, in the app-name column, with the version line's style (Body S, `subtitle`, same top gap). Plain text, no link, not pressable (the version line keeps its long-press for DEV).
- Seen on the SE (English): the column next to the 64-pt icon is narrow, so the line wraps after the colon ("Free catalogue recipes: / TheCocktailDB"); nothing is cut, the icon stays centred. Not changed — moving it out of the column would change the layout. Screenshots in 12.7 show both languages.
- Test (2) in `i18n.test.ts`: both strings verbatim; `aboutCredit` is the only string in either dictionary that names the source, so the line cannot be shown twice by accident. 146/146.
- TESTING.md § 7: the credit line, once, both languages, SE wrap.
- Files: `src/screens/AboutScreen.tsx`, `src/i18n/en.ts`, `uk.ts`, `src/i18n/__tests__/i18n.test.ts`, `design_handoff_mocktail_1.2/COPY_EN_UK.md`, `TESTING.md`. Verified: `tsc` clean, tests 146/146 in 16 suites, the iOS bundle builds, the line seen in the simulator.

## 2026-10-22 · 1.2 task 12.3 — bundled placeholder instead of Unsplash (Claude Code)
- New `assets/recipe-placeholder.jpg` (900 × 900, 43 KB, the size of our drink photos): an empty set — light backdrop and table edge — built by a script from the glass-free edges of 12 of our catalogue photos (averaged per row, blended left to right, light grain). No new artwork, no stock image; same light, colours and horizon as the photos around it. Decision without asking; Cowork can replace the file with a designed one (same name, same size).
- `recipeImageSource` (`src/utils/recipeImage.ts`): bundled catalogue photo → collection photo → the user's own photo (`recipe-photo:`) → the placeholder. Any web address now gets the placeholder, which also covers own recipes saved by 1.0 / 1.1 with the Unsplash address (no migration). `RecipeCard` takes the resolved image only.
- Add Recipe saves `imageUrl: ''` when there is no photo (was the Unsplash address); removing the photo on Edit gives the placeholder too.
- Network: with 12.2 and this, `src` has no address the app loads by itself. What is left is user-tapped links (privacy, support, rate, App Store link in the share text) and StoreKit. The test that guards this comes with 12.5.
- Checked in the simulator (SE, Expo Go): "Show an example" → Save, no photo → the card on Home and the recipe page show the placeholder. Screenshot: `~/Desktop/mocktail-1.2-offline/SE-en-dark-own-recipe-placeholder.png`. The test recipe was deleted afterwards.
- Test `src/utils/__tests__/recipeImage.test.ts` (3): catalogue photo whatever was saved; own photo from the phone; no photo or a web address → placeholder. 144/144.
- TESTING.md § 5: own recipe without a photo, new or from 1.0 / 1.1.
- Files: `assets/recipe-placeholder.jpg`, `src/utils/recipeImage.ts`, `src/utils/__tests__/recipeImage.test.ts`, `src/components/RecipeCard.tsx`, `src/screens/AddRecipeScreen.tsx`, `TESTING.md`. Verified: `tsc` clean, tests 144/144 in 16 suites, the iOS bundle builds.

## 2026-10-22 · 1.2 task 12.2 — no TheCocktailDB API at run time (Claude Code)
- Removed `src/api/` (`api.ts` requests, `config.ts` with the key and its test-key warning, `detailsCache.ts` cache + prefetch, `recipes.ts`). Nothing imports it.
- Catalogue slice: only the 58, no `status` / `fillingIn` / load actions. Home: no loading spinner, no error screen with "Try again", no "loading details" line. Surprise: picks at once (first pick in the initial state), shuffle and back switch drinks without requests, no load-error screen or "Try again" (an empty list still says `noRecipes`). Recipe: no loading / error / "Try again"; a catalogue drink saved by an older version gets its details from the bundle (`withDetails`). My Bar: no load call.
- The key: `config.ts` is gone; `app.json` and `eas.json` never mentioned it (checked). README's run instructions no longer copy `.env.example` or ask for a key. `.env.local` untouched. Left for Vlad: `.env.example` (holds only this key) — delete? And the `EXPO_PUBLIC_COCKTAILDB_API_KEY` environment variable on expo.dev is no longer read. CLAUDE.md still describes `src/api` and the key; a change is proposed, not made.
- Old caches: `@mocktail-finder/details/v1` (1.1) and `/v2` (1.2 test builds) are removed at start (`removeOldCaches`, one `multiRemove`; once they are gone it does nothing, which makes it one-off). Their keys left `STORAGE_KEYS`.
- TheCocktailDB photos: no web fallback is left. The share card no longer takes a web photo; the share text no longer ends with a photo link (an old favourite carried the TheCocktailDB thumbnail, an own recipe without a photo the Unsplash stock image); comments in `drinkPhotos.ts`, `recipeImage.ts` updated. The Unsplash placeholder itself is 12.3.
- Strings no longer used, kept because translations are not to be touched: `loadError`, `loadingRecipes`, `loadingRecipe`, `loadingDetails`, `recipeLoadError`, `tryAgain`.
- TESTING.md (same commit as the behaviour): § 1 no offline error line, § 4 Surprise without a spinner, § 5 the "details load again" item → an update-from-1.1 check that catalogue favourites come with ingredients and steps. The airplane-mode item comes with 12.5.
- Tests: `selectors.test.ts` uses the store as it starts (the bundled 58) instead of loading a fake list; `recipeText.test.ts` without the photo link.
- Files: `src/api/*` (deleted), `src/store/catalogueSlice.ts`, `src/screens/MocktailFinderScreen.tsx`, `RandomScreen.tsx`, `RecipeDetailsScreen.tsx`, `MyBarScreen.tsx`, `src/storage/storage.ts`, `App.tsx`, `src/utils/recipeText.ts`, `src/utils/recipeImage.ts`, `src/data/drinkPhotos.ts`, tests, `README.md`, `TESTING.md`. Verified: `tsc` clean, tests 141/141 in 15 suites, the iOS bundle builds.

## 2026-10-22 · 1.2 task 12.1 — bundled catalogue (Claude Code)
- Task 12 added to TASKS.md (Vlad's decision of 22 Oct: the 58 free drinks are bundled, no TheCocktailDB at run time).
- New `src/data/catalogue/` (`catalogue.json` + `index.ts`): the 58 drinks, built once from `design_handoff_mocktail_1.2/data/recipes.json`. Ids without the `db-` prefix = TheCocktailDB's idDrink; order = recipes.json = the API list (checked). `catalogueToRecipe` builds the Recipe the API lookup used to: "measure name" lines, parts, instructions, tags from `deriveTags`, the tag subtitle, `imageUrl: ''` (photo from `drinkPhoto`).
- recipes.json against the API (snapshot of 22 Oct, saved as `src/data/__tests__/fixtures/cocktaildb-api-2026-10-22.json`, no image URLs): ids, names, glasses, ingredient names, measures, their order and the joined steps are identical for all 58. Missing only the drink category, which `deriveTags` uses (12780, Coffee / Tea, loses "Hot" without it), so `category` comes from the snapshot. recipes.json's own `tags` are just the first three (the card), so tags are still derived at run time.
- Wiring: the catalogue slice starts with the 58, `ready` (no request); `loadCatalogue` only puts them in place; favourites (`FavoritesContext`, `FavouritesScreen`) merge details from the bundled catalogue (`withDetails`) instead of the cache. The API code is unused from here and goes in 12.2.
- Test `src/data/__tests__/catalogue.test.ts` (8): ids, names, ingredients, measures and instructions = the API; card lines and tags = what the API path built; ingredient chips pick the same drinks; My Bar keys = `DRINK_KEYS`; every measure with a number scales for servings, word-only ones stay; every drink has its Ukrainian entry (same ingredient count) and its photo; an old favourite gets filled, own recipes are left alone.
- Decision without asking: the reference for "what the API gave" is a one-off snapshot (59 requests with TheCocktailDB's public test key `1`, not the key in `.env.local`).
- Files: `src/data/catalogue/catalogue.json`, `src/data/catalogue/index.ts`, `src/data/__tests__/catalogue.test.ts`, `src/data/__tests__/fixtures/cocktaildb-api-2026-10-22.json`, `src/store/catalogueSlice.ts`, `src/context/FavoritesContext.tsx`, `src/screens/FavouritesScreen.tsx`, `TASKS.md`. Verified: `tsc` clean, tests 141/141 in 15 suites, the iOS bundle builds.

## 2026-10-22 · City removed from the history too (Claude Code)
- Answer to the open question below (Vlad: yes, git history stays as it is). In quotes of the old toast, `[…]` now marks the words that were cut; the two entries about the toast's non-breaking space are reworded without them. Changed: earlier entries of this log, the handoff's `README.md`, `reference/mf-data.js` and the first table in COPY_EN_UK.md.
- The prototype held the same toast inside the file, in a gzip + base64 module (the copy of `mf-data.js` it runs), so a plain search missed it. That module was unpacked, the two toasts edited the same way, packed again; nothing else in the file changed. Checked: Node unpacks it and parses it; the prototype opens in the browser (served from `localhost`), renders, and its data has the new toasts. Its only console errors are pre-existing 404s (no favicon, image templates requested before binding).
- Test: the old-wording list no longer repeats the city; the "never says where the maker lives" test covers it. Its search pattern is the only place in the files that names the city.
- Left as is: git history (old file versions and the message of commit `decbc68`).
- Files: `STATUS.md`, `design_handoff_mocktail_1.2/README.md`, `COPY_EN_UK.md`, `reference/mf-data.js`, `prototype/mocktail-finder-1.2-prototype.html`, `src/i18n/__tests__/i18n.test.ts`. Verified: `tsc` clean, tests 133/133 in 14 suites. No build.

## 2026-10-22 · Tip jar toast: no city (Claude Code)
- Vlad: the app should not say where he is from. `thanksToast` is now "Cheers! This one's on you — thanks." / «Будьмо! Цей за ваш рахунок — дякую.»: his text minus the two words naming the city, nothing else reworded (decision without asking). The non-breaking space added to the toast earlier today went with them.
- On the iPhone SE the toast now fits on one line in both languages (the toast design is "one short line").
- Test: pinned toasts updated; new test "never says where the maker lives" fails if any string in either dictionary names the city. 133/133.
- COPY_EN_UK.md → Build 7: toast row and note. TESTING.md § 3: the new toast, one line on the SE.
- Screenshots: the two toast frames in `~/Desktop/mocktail-1.2-tips/` retaken (throwaway edit, not committed). The other eight frames show no toast.
- Not changed (history): earlier entries of this log and the handoff's original files (README, `reference/mf-data.js`, the first COPY table) still quote the old toast; git history keeps every old version anyway (rewriting it would need a force push, which is not allowed). Open question: scrub the city from those docs too? Waiting for Vlad.
- Files: `src/i18n/en.ts`, `uk.ts`, `src/i18n/__tests__/i18n.test.ts`, `design_handoff_mocktail_1.2/COPY_EN_UK.md`, `TESTING.md`. Verified: `tsc` clean, tests 133/133 in 14 suites. No build.

## 2026-10-22 · Tip jar toast: non-breaking spaces (Claude Code)
- Answer to the open question below (Vlad: yes). `thanksToast` keeps its last two words (en and uk; removed later the same day, see above) on one line with a non-breaking space: the same escape as `tipText` / `tipNote` in `en.ts` / `uk.ts`, `&nbsp;` in COPY_EN_UK.md → Build 7 (note updated).
- Result on the iPhone SE: "Cheers! This one's on you — thanks / […]." and «Будьмо! Цей за ваш рахунок — дякую / […].» No single word on the second line, no one-letter «з» at the end of the first.
- Test: the pinned toasts carry the escape; the "on one line" test now covers both toasts (132/132). TESTING.md § 3 updated.
- Screenshots: the two toast frames in `~/Desktop/mocktail-1.2-tips/` retaken (`SE-en-dark-after-tip-simulated.png`, `SE-uk-dark-after-tip-simulated.png`; toast simulated with a throwaway edit, not committed). The other eight frames show no toast and are still current.
- How: the escapes were written by a script, not the editor; the editor turns a typed escape into the invisible character (seen in the previous round).
- Files: `src/i18n/en.ts`, `uk.ts`, `src/i18n/__tests__/i18n.test.ts`, `design_handoff_mocktail_1.2/COPY_EN_UK.md`, `TESTING.md`. Verified: `tsc` clean, tests 132/132 in 14 suites. No build.

## 2026-10-21 · Tip jar copy: non-breaking spaces (Claude Code)
- Answer to the open question below (Vlad: yes). A non-breaking space keeps "is open." (`tipText`, en) and «За бажанням» (`tipNote`, uk) on one line. Written as the `\u00a0` escape in `en.ts` / `uk.ts` (visible in code, as in `recipeParts.ts`) and as `&nbsp;` in COPY_EN_UK.md → Build 7, with a note there.
- Result: iPhone SE English "…The bar / is open."; Pro Max Ukrainian "…крім моєї вдячності. / За бажанням, оплата через App Store." Other line breaks unchanged.
- Test: the pinned strings carry `\u00a0`, plus a test that both pairs stay joined. TESTING.md § 7: the words stay on one line on any iPhone.
- Screenshots in `~/Desktop/mocktail-1.2-tips/` retaken, the same 10 frames (after-tip pill and toast again simulated with a throwaway edit, not committed).
- Open question (seen, not changed): on the SE the toast's second line is a single word — «[…].» after a one-letter «з» left at the end of the first line in Ukrainian, "[…]." in English. A non-breaking space before that word would keep them together. Waiting for Vlad.
- Files: `src/i18n/en.ts`, `uk.ts`, `src/i18n/__tests__/i18n.test.ts`, `design_handoff_mocktail_1.2/COPY_EN_UK.md`, `TESTING.md`. Verified: `tsc` clean, tests 132/132 in 14 suites. No build.

## 2026-10-21 · Tip jar copy rewritten by Vlad (Claude Code)
- `tipTitle`, `tipText`, `tipNote`, `thanks` (the pill on a card after a tip) and `thanksToast` replaced in `src/i18n/en.ts` and `uk.ts`, verbatim from Vlad: "Buy the maker a drink" / «Пригостіть автора»; "I make this app on my own. Every thank-you is motivation for the next update. The bar is open." / «Цей застосунок я роблю сам. Кожна подяка — мотивація на наступне оновлення. Бар відкрито.»; "Tips unlock nothing but my gratitude. Optional, paid through the App Store." / «Чайові не відкривають нічого, крім моєї вдячності. За бажанням, оплата через App Store.»; "Cheers!" / «Будьмо!»; "Cheers! This one's on you — thanks […]." / «Будьмо! Цей за ваш рахунок — дякую […].» Card names (Lemonade / Smoothie / Punch) and the layout unchanged: three cards side by side, icon · name · price, no caption under the drink.
- `COPY_EN_UK.md` → "Build 7": the five rows, and the intro line says which keys it replaces. The handoff's original "About and settings" table, `README.md`, `reference/mf-data.js` and the prototype keep the old wording as history (Build 7 overrides them, as with the 9 Oct `tipText` / `tipNote` change).
- Grep for the old strings ("Drinks for the developer", «Напої для розробника», "Thank you! Cheers […]", «Дякую! Вітання […]»): none left in `src/` (tour and hints included) or TESTING.md (§ 3 and § 7 updated). Left on purpose: this log, ticked TASKS.md items 4 and 8, the handoff files above. Code comments that quoted the old copy (`AboutScreen`, `TipCard`, `PurchasesContext`) now name the keys.
- Test: `i18n.test.ts` → "tip jar copy (rewritten 21 Oct)": the five strings in both languages, card names unchanged, none of the old phrases in either dictionary.
- Seen in the simulator (Expo Go: no StoreKit, so prices read "—" and the cards are dimmed): the new toast takes two lines on the SE in both languages, not clipped. Typography, not changed: on the SE in English "open." is alone on the last line of `tipText`; on the Pro Max in Ukrainian «За» ends the first line of `tipNote`.
- Screenshots: `~/Desktop/mocktail-1.2-tips/` — SE en / uk × light / dark, Pro Max en / uk dark, SE en / uk after a tip (pill and toast simulated with a throwaway edit, not committed).
- Housekeeping: removed the stray worktree `.claude/worktrees/elegant-wilson-4e785d` and branch `claude/elegant-wilson-4e785d` (both at `65dab2f`, no changes, never pushed). No build.
- Files: `src/i18n/en.ts`, `uk.ts`, `src/i18n/__tests__/i18n.test.ts`, comments in `src/screens/AboutScreen.tsx`, `src/components/TipCard.tsx`, `src/purchases/PurchasesContext.tsx`, `design_handoff_mocktail_1.2/COPY_EN_UK.md`, `TESTING.md`. Verified: `tsc` clean, tests 131/131 in 14 suites.
- Open question: keep those words together with a non-breaking space ("is open.", «За бажанням»)? Waiting for Vlad.

## 2026-10-09 · 1.2 build 7 — uploaded to TestFlight, not submitted for review (Claude Code)
- Vlad's ok in the terminal ("ок на збірку 7"). `npx eas-cli@latest build --platform ios --profile production --non-interactive`.
- Result: **finished**, version **1.2.0**, build **7** (auto-incremented from 6), commit `131b47c`.
  - Build: https://expo.dev/accounts/filon-experience-design/projects/mocktail-finder/builds/3caf3ad3-8f63-4b5c-bd0c-02bf3582a765
- Upload (Vlad's ok, "ок на submit 7"): `eas submit --platform ios --id 3caf3ad3-… --non-interactive` — **uploaded** first try (ascAppId from `eas.json`). Submission: https://expo.dev/accounts/filon-experience-design/projects/mocktail-finder/submissions/d00cdd0e-059d-4ce0-901a-171c9f9c5ab2
- Not submitted for review. **Next:** Apple processing (email), then TESTING.md on the phone — especially § 8: install 1.1 from the App Store, add data, update to build 7 → "What's new in 1.2" tour, theme, language and recipes kept; About shows "Version 1.2.0 (7)".

## 2026-10-09 · Build 7 fixes from Vlad's review (Claude Code)
- Answers: Restore stays `subtitle`; Bartender school keeps the graduation cap.
- **Copy:** `descPh` (uk) → «напр., Освіжний тропічний напій»; every Ukrainian «напр.» placeholder now reads «напр., …» (test). Tag Frozen (uk) «Фрозен» → «Заморожений» (category chips and Add Recipe).
- **New token `brandText`:** light `#00796B` (teal-700, 5.32:1 on white, ≥ 4.83:1 on the light greys), dark = `brand` (`#14B8A6`). Used for brand-coloured **text and icons**: active tab label + icon, SectionTitle links ("Everything · price"), outline-button labels (`Button`, paywall `PriceButton`), About row icons, OptionSheet check, FeatureRow / IngredientGroup icons and caption, removable-chip ×, TipCard and LockedCard icons, the tour's "N drinks…" line, Surprise tags. Fills, borders, rings, spinners and the switch track keep `brand`. Test: `src/theme/__tests__/contrast.test.ts` (brandText and subtitle ≥ 4.5:1 on background and surface, both themes). Not changed: the share-card PNG colours (`theme/shareCard.ts`, fixed image design).
- **Add Recipe:** "Show an example" is now a button — `SparklesIcon` (Lucide "sparkles") + Button type in `brandText`, on the right of the "Photo (optional)" label row; it wraps under the label when there is no room (SE Ukrainian). The empty band under the header is gone: the form padded twice (keyboard view and scroll view); now one padding like My Bar (`spacing.screen` sides, `spacing.m` top) — the fields are also 24 pt wider on each side.
- **Version line:** already "Version 1.2.0 (N)" since task 8 — `Constants.platform.ios.buildNumber` is the binary's `CFBundleVersion` (checked in `expo-constants` native code), no new dependency. Expo Go has none, so the screenshots show no brackets; TestFlight build 7 shows "(7)". TESTING.md item added.
- TESTING.md: § 8 update-from-1.1 item (Vlad's wording), § 7 version and brandText items, § 5 example button / Frozen / placeholder.
- Screenshots: `~/Desktop/mocktail-1.2-build7-review/fix/` (SE, Ukrainian, light): About, Add Recipe before / after the example, My Bar.
- Verified: `tsc` clean, tests 128/128 in 15 suites.

## 2026-10-09 · 1.2 task 11 — review screenshots, STOPPED before the build (Claude Code)
**Report for Vlad.** Task 11 bullets 1–6 are done (commits `6ef10cc`, `61b5db3`, `417e196`, `bf54586`, `48e193f`; bullet 6 = the tour bug fix `373a45f`). Nothing built or uploaded. Build 7 needs Vlad's ok.
- Checks: `npx tsc --noEmit` clean; `npm test` 124/124 in 14 suites.
- **Screenshots: `~/Desktop/mocktail-1.2-build7-review/`** — 56 files: `SE/` and `ProMax/` × `en-light`, `en-dark`, `uk-light`, `uk-dark` × 7 frames: About (new row, quiet Restore), tip jar (new copy), My Bar starter card + scrolled to the end, Add Recipe (example placeholders), Add Recipe end (help line above Save), Add Recipe with the example filled. Pro on through the DEV switch; Expo Go, so tip prices read "—" (no StoreKit). Made with a throwaway in-app driver and a local-only screenshot server, not committed.
- Fixes from looking at them (this commit):
  - The "Bartender school" icon showed a **heart**: `MapPinIcon` actually draws a heart (a misnamed 1.1 icon) — it read as Favourites. Now `GraduationCapIcon` (Lucide graduation-cap, same 24 × 24 outline style as `barIcons`). Decision without asking; Cowork can replace it.
  - "Show an example" sat indented and loose (the shared text `Button`'s padding). Now a plain text button aligned with the field labels, Button type in `subtitle`, `hitSlop` 8 for a 44-pt target.
- **Accessibility finding (pre-existing, polish, low-vision users):** `brand` #009689 used as text on white = **3.67:1** (< 4.5:1) — links like "Everything · …" and outline-button labels ("Add ingredients", "More ingredients"). Dark theme is fine (7.13:1). Not changed; a darker light-theme text brand would fix it. Vlad decides.
- Open questions:
  1. Restore uses `subtitle` (4.84:1) instead of `textMuted` (2.6:1) — ok?
  2. Bartender school icon: graduation cap ok, or a dedicated one from Cowork?
  3. Add Recipe description placeholder stays `descPh` ("e.g. A refreshing tropical drink" / «напр. Освіжний тропічний напій») — the build-7 copy has no new one; the new name placeholder writes «напр.,» with a comma. Keep, or a new `arDescPh`?
- Not verifiable here: Bartender school tour run end-to-end on screen and VoiceOver hints — in TESTING.md for the phone.
- **Next, only after Vlad's ok:** `npx eas-cli@latest build --platform ios --profile production --non-interactive` → build 7; then `eas submit` with a separate ok (the `ascAppId` is set now).
- Local only, not in git: `ios/` regenerated by `expo prebuild` + `pod install` for the Release reproduction (ignored); the 1.1.0 worktree was removed; the test Release app was uninstalled from Mocktail SE.

## 2026-10-09 · 1.2 task 11.5 — Add Recipe for a first-timer (Claude Code)
- Placeholders → examples: name `arNamePh`, ingredient `arIngredientPh`, amount `arAmountPh`, step `arStepPh` (every step field; the number stays in the circle). The fields keep their real names for VoiceOver (`accessibilityLabel`: Recipe name, Ingredient, Amount, Step N), so the example is not read as the label.
- `arHelp` caption: placed after the steps, just above Save (decision: "under the form", read before saving).
- Text button `arExample` / `arExampleClear` at the top of the form, **new recipe only** (hidden on Edit). Show fills name `exName`, description `exDesc`, ingredients `exIng1–4` split on " · " into amount + name, steps `exStep1–2`. Clear empties those four; photo and character tags are not touched (the example does not set them). Nothing is saved unless the user taps Save; after Save the form resets as before.
- `src/utils/recipeExample.ts` (`splitExampleLine`, `exampleRecipe`) + tests (4); total 124/124. Old `namePh` ("Tropical Sunrise") is no longer used on the form.
- New strings (en + uk, verbatim): `arNamePh`, `arAmountPh`, `arIngredientPh`, `arStepPh`, `arHelp`, `arExample`, `arExampleClear`, `exName`, `exDesc`, `exIng1–4`, `exStep1–2`.
- Files: `src/screens/AddRecipeScreen.tsx`, `src/utils/recipeExample.ts`, `src/utils/__tests__/recipeExample.test.ts`, `src/i18n/en.ts`, `uk.ts`, `TESTING.md` § 5. Verified: `tsc` clean; screenshot with the task-11 set.

## 2026-10-09 · 1.2 task 11.4 — My Bar starter card (Claude Code)
- New `BarStarterCard` (My Bar → What I have, Pro, nothing ticked shown): `barStartT`, three numbered lines `barStart1–3` (brand circles like the recipe steps), the 13 `STARTER_KEYS` as tickable `Chip`s, outline button `barStartMore` → the Add ingredients sheet. The first tick shows the normal `BarSummaryCard` with the chip in it; removing the last tick brings the starter back. Free keeps the locked card.
- `showBarStarter()` in `src/utils/myBar.ts` decides it (= no shown tick).
- **Bug found by the new test and fixed:** tonic is only in collection drinks, so for Pro without collections a tick on it was filtered out of "Your bar" and the starter card would not change. `shownTicks` now always keeps starter ingredients.
- Not added: the "Ice, water, sugar and salt are always in." note — not in the card's spec (it stays on "Your bar").
- New strings (en + uk, verbatim): `barStartT`, `barStart1–3`, `barStartMore`. Components: new `BarStarterCard`.
- Tests: `showBarStarter` (4) in `myBar.test.ts`; total 120/120.
- Files: `src/components/BarStarterCard.tsx`, `src/screens/MyBarScreen.tsx`, `src/utils/myBar.ts`, `src/utils/__tests__/myBar.test.ts`, `src/i18n/en.ts`, `uk.ts`, `TESTING.md` § 6. Verified: `tsc` clean; screenshot with the task-11 set.

## 2026-10-09 · 1.2 task 11.3 — "Bartender school" in About (Claude Code)
- New `AboutRow` between Theme and Restore Purchases: label `aboutTour`, no value, chevron, VoiceOver hint `aboutTourHint`. Visible to everyone, in every build.
- Tap → `useOnboarding().startSchool()`: the new-install tour from step 0 for any user (`tourFor({ user, isPro, school })` in `logic.ts`), Pro step skipped for Pro users. The first card shows `tourSchoolT` / `tourSchoolS` instead of Welcome (app icon kept). It navigates to Home (closing About) like the DEV replay. Session only: nothing is persisted until it ends, then it ends like the normal tour (steps shown count as seen). The DEV panel keeps its two replay buttons.
- New strings (en + uk, verbatim from COPY_EN_UK.md): `aboutTour`, `aboutTourHint`, `tourSchoolT`, `tourSchoolS`.
- **Decision without asking:** row icon = `MapPinIcon` (an existing icon, "tour"); the handoff has none for this row. The martini is a tall logo-shaped icon and would not fit a 50-pt row. **Open question for Cowork:** a dedicated icon if wanted.
- Components changed: `AboutRow` (`hint`), `CoachState` (`school`). Tests: `tourFor` (3) in `logic.test.ts`; total 116/116.
- Files: `src/onboarding/logic.ts`, `OnboardingContext.tsx`, `CoachOverlay.tsx`, `src/components/AboutRow.tsx`, `src/screens/AboutScreen.tsx`, `src/i18n/en.ts`, `uk.ts`, `TESTING.md`. Verified: `tsc` clean; screenshot with the task-11 set.

## 2026-10-09 · 1.2 task 11.2 — Tip jar copy (Claude Code)
- `tipText` and `tipNote` replaced in `src/i18n/en.ts` and `uk.ts` with the strings from COPY_EN_UK.md → "Build 7 (Cowork, 9 Oct)", verbatim. No layout change.
- Files: `src/i18n/en.ts`, `src/i18n/uk.ts`, `TESTING.md` § 7. Verified: `tsc` clean, tests 113/113 (the i18n key-parity test included); screenshot of the tip jar with the task-11 set.

## 2026-10-09 · 1.2 task 11.1 — Restore Purchases, quieter (Claude Code)
- Paywall and collection sheet: the Restore text button goes from Button / brand to **Body S / `subtitle`**. About: `AboutRow` gets `muted` (icon and label in `subtitle`, label Body S, row height unchanged), used by the Restore row.
- **Decision without asking (accessibility):** the task names `textMuted`, but `textMuted` in light is #99A1AF on white = **2.6:1**, below the 4.5:1 text minimum. `subtitle` (#6A7282) = **4.84:1** light, 5.78–6.99:1 dark (in dark both tokens are the same colour). `subtitle` is also exactly what the prices note uses, which the task names as the target look. Cowork/Vlad: say if you want `textMuted` anyway.
- Touch area: `hitSlop` 8 on the two text buttons, so the target is ≥ 44 pt without moving anything.
- Still `accessibilityRole="button"` everywhere. Components changed: `AboutRow` (`muted`).
- Files: `src/screens/PaywallScreen.tsx`, `src/components/CollectionSheet.tsx`, `src/components/AboutRow.tsx`, `src/screens/AboutScreen.tsx`, `TESTING.md`. Verified: `tsc` clean; screenshots with the task-11 set.

## 2026-10-09 · Bug: no tour after updating from 1.1 (build 6) — fixed (Claude Code)
- Vlad's report: build 6 from TestFlight over 1.1.0 (build 5) with his data showed no tour, not at first launch and not later. A clean install did show it. His 1.1 data is gone from the phone, so it was reproduced on the simulator.
- Ruled out by reading the code: the tour is not behind `__DEV__` or a DEV switch; no persisted "hints off" exists; the 1.1 storage keys (favourites, own recipes, theme) match what 1.2 checks; the first tour card (Welcome / What's new) has no target, so no layout measurement can hide it.
- Reproduction in Release on "Mocktail SE" (iOS 26.5):
  - 1.1.0 built from tag `v1.1.0` (`xcodebuild -configuration Release`; `expo run:ios` could not find the Simulator app from this shell, and two old pods needed `IPHONEOS_DEPLOYMENT_TARGET=15.1` with the current Xcode; local build only, nothing in the repo).
  - 1.1-format data written into its AsyncStorage: a favourite (Afterglow), an own recipe with 1.1 string ingredients, theme "dark"; 1.1 showed them (dark theme).
  - 1.2 Release (`release/1.2` at `163a9d2`) installed over it. **With clean 1.1 data the update tour did show** ("What's new in 1.2", dark theme kept); `@mocktail-finder/onboarding` = `{tourDone:false,user:"upd"}`.
  - **With one broken entry (`null`) in the saved recipes: no tour, the saved dark theme ignored, a "Collections" hint instead** — on every launch. That matches Vlad's phone.
- **Cause:** `App.tsx` read six things during the splash with one `Promise.all`. `hydrateStore` ran `migrateRecipe` on every saved recipe and threw on a broken entry, so the whole `Promise.all` rejected: the onboarding state, theme and language were never set and the onboarding fell back to `tourDone: true` — the tour was skipped silently and permanently. Whether Vlad's data had exactly a `null` entry cannot be checked any more; any failure of any of the six reads had the same effect.
- **Fix:**
  - `src/utils/startup.ts` `orFallback`: every startup read falls back on its own, so one failure no longer costs the others.
  - The onboarding fallback is now `tourDone: false` (`ONBOARDING_FALLBACK`): if the state cannot be read, the tour shows rather than being skipped.
  - `savedRecipes()` in `src/store/store.ts` drops entries that are not recipes before migration, in `hydrateStore` and in `FavoritesContext`.
- Tests: `src/onboarding/__tests__/storage.test.ts` (10): clean install → new tour; install over 1.1 (favourites + recipes + theme, and each alone) → update tour; broken entry still an update; second launch keeps the tour pending; `savedRecipes`; `hydrateStore` with a broken entry resolves (fails on the old code); one failed read keeps the others. Total 113/113.
- Verified: `tsc` clean; the same broken 1.1 data on the simulator in Release now shows "What's new in 1.2" with the dark theme kept. TESTING.md § 8: new item for the update path on the phone.
- Files: `App.tsx`, `src/utils/startup.ts`, `src/store/store.ts`, `src/context/FavoritesContext.tsx`, `src/onboarding/__tests__/storage.test.ts`, `TESTING.md`.

## 2026-10-09 · 1.2 build 6 — uploaded to TestFlight, not submitted for review (Claude Code)
- Vlad reviewed the release screenshots and gave the ok for the build.
- Before: `npx tsc --noEmit` clean; Expo account confirmed.
- `npx eas-cli@latest build --platform ios --profile production --non-interactive` (non-interactive = "n" to the Apple-account login; credentials from Expo's servers: distribution certificate and provisioning profile valid until 15 Sept 2027).
- Result: **finished**, version **1.2.0**, build number **6** (auto-incremented from 5), distribution store, SDK 54, commit `7f84eca`.
  - Build: https://expo.dev/accounts/filon-experience-design/projects/mocktail-finder/builds/0a90bb60-ce99-42ea-8895-72c504791c9f
- Upload (Vlad's ok, 9 Oct): `npx eas-cli@latest submit --platform ios --id 0a90bb60-… --non-interactive`.
  - First try failed before uploading anything: "Set ascAppId in the submit profile (eas.json)". Non-interactive mode cannot ask which App Store Connect app to use.
  - Fix: `eas.json` → `submit.production.ios.ascAppId` = `6811610325` (the public App Store id).
  - Second try: **uploaded** with the ASC API key from EAS servers (key 69L77B3H8P). Submission: https://expo.dev/accounts/filon-experience-design/projects/mocktail-finder/submissions/e0919b4e-223e-43b8-8719-8dd9b839da06
- Not submitted for review. **Next:** Apple processes the build (≈5–10 min, email), then TestFlight on Vlad's iPhone per `TESTING.md`. The 11 products, Family Sharing and a sandbox tester must exist in App Store Connect before testing purchases.

## 2026-10-08 · 1.2 task 10 — ready for review, STOPPED before the build (Claude Code)
**Report for Vlad.** Tasks 0–9 are done and pushed (`release/1.2`, last code commit `78fa0fd`). Nothing has been built or uploaded.
- Checks:
  - `src/data/uk/drinks.json` is unchanged since Cowork delivered it on 7 Oct; there is nothing newer on GitHub.
  - `npx tsc --noEmit` clean; `npm test` 103/103 in 11 suites; `npx expo export --platform ios` bundles (1559 modules); `npx expo install --check` up to date.
  - `app.json`: version 1.2.0, bundle id unchanged, no `ios.buildNumber` (EAS `appVersionSource: remote` + `autoIncrement` → the next build is 6, never reused).
- **Screenshots for review: `~/Desktop/mocktail-1.2-release-review/`** — 88 files: `SE/` and `ProMax/` × `en-light`, `en-dark`, `uk-light`, `uk-dark` × 11 screens:
  - Home, Recipe Free, Recipe Pro, My Bar Free, My Bar Pro, Shopping list, Paywall (opened from Servings), Collection sheet (Winter Warmers), About, tour welcome, tour Collections.
- How they were made:
  - A throwaway driver in the app (not committed) switched language and theme through the app's own settings and used the DEV switches for Free / Pro. Hints were off for the run.
  - The driver asked a local-only screenshot server on the Mac for each frame and waited for it, so every file shows exactly the screen named.
  - Two first attempts were discarded. Another Claude session was driving the shared simulators for Pace Tape at the same time, and log-based timing lagged on the Pro Max.
- **New simulators** (Vlad's ok, 8 Oct): "Mocktail SE" (iPhone SE 3rd gen) and "Mocktail Pro Max" (iPhone 17 Pro Max), iOS 26.5, used only by this project, so other projects' sessions cannot interfere. Expo Go, the `exp://` approval and the 9:41 status bar are set up on both.
- What the screenshots cannot show yet:
  - **Prices**: Expo Go has no StoreKit, so every buy button reads "Not available right now" and the tip cards "—". Real prices, the 0.6 s skeleton, purchasing and "Thanks!" need the 11 products in App Store Connect and a TestFlight build.
  - On the SE, Recipe Free and Pro look the same above the fold; the locked Servings row and Pro buttons are lower. The Pro Max shows the difference.
- **Next, only after Vlad's ok**:
  1. `npx eas-cli@latest build --platform ios --profile production` (answer **n** to the Apple-account login question).
  2. TestFlight on Vlad's iPhone per `TESTING.md` (sandbox: Pro, a collection, Everything on a second tester, a tip, Ask to Buy, Restore after reinstall).
  3. Cowork updates screenshots / What's New / App Store Connect.
  4. `eas submit` only with a separate ok.
- Before TestFlight: the 11 products from TASKS.md must exist in App Store Connect (Pro, Everything, 6 collections, 3 tips), Family Sharing on for the 8 non-consumables, plus a sandbox tester. Vlad / Cowork do this; Claude Code does not touch App Store Connect.

## 2026-10-08 · 1.2 task 9 — G. Tour and hints (Claude Code)
- **Logic** `src/onboarding/logic.ts` (pure, tested):
  - `tourSequence`: new install welcome + Collections, Servings, Shopping list, Share as a card, Your own recipes, What's at home?, Mocktail Finder Pro; update from 1.1 what's new + the same without Your own recipes; Pro users skip the last step.
  - `stepCounter` ("1 of 7", none on the first card); `detectTourUser` (update = favourites, own recipes or a saved theme on the first 1.2 launch).
  - `hintFor`: the README chains — Recipe Servings → Shopping list → Share as a card → Keep the ones you love; Home Collections → Can't decide?; Add Recipe Your own recipes until a photo; Shopping list Tick or remove; My Bar What's at home? → Mocktail Finder Pro. One at a time, each once, only after a navigation that follows the tour, never over a sheet, modal, About or the paywall.
  - `afterHint`: a Free user who dismisses a paid hint gets no more paid hints until the next session. `STARTER_KEYS` for What's at home?.
- **State** `@mocktail-finder/onboarding` (`STORAGE_KEYS.onboarding`): tour done, user (new / upd), seen hints, session counter; read during the splash (`loadOnboarding`, which also detects the user on the first 1.2 launch). Session-only: navigation count, opened recipes, the paid-hint pause.
- **`OnboardingProvider`** (inside the NavigationContainer, under `PaywallProvider`):
  - Runs the tour: each step takes the user to its screen (the tour recipe is Virgin Margarita when Dry January is open, otherwise Afterglow). Skip anywhere; the last step "Learn more" → paywall (My Bar highlighted), "Not now" → Home; every shown step counts as seen.
  - Counts navigations through `navigationRef`, reads the route for the hint rules, keeps a registry of `CoachTarget`s. Screens report facts with `useCoachFacts`.
  - `OverlayProvider` counts open sheets (`BottomSheet`, the share-card preview) so hints never sit on top of one.
- **`CoachOverlay`** (at the root, over the navigator):
  - Tour: `coachDim` backdrop with a cut-out (four rectangles) and a 3 px `coachRing`; the UI underneath is blocked.
  - Hint: a 3 px ring that pulses outwards over 1.6 s (static with Reduce Motion), no dim, the UI stays usable; hidden while its target is under the status bar or the tab bar.
  - `CoachBubble` (inside the overlay): caret up / down, pill "Pro" (Free) / "New in 1.2" (Pro users updating), counter, title, text, the what's-new list, the What's at home? starter chips (they tick My Bar) with "N drinks you can make right now", Skip / Next / Done / Got it / See Pro / Learn more / Not now as the README lists.
- **Targets** (`CoachTarget`): first collection card (coll), Surprise pill, Servings row, Add to shopping list, Share as card, recipe heart (fav), Add Photo, the My Bar tab button, the first shopping-list row (swipe).
- **Decision without asking**: a tour step about a recipe tool scrolls the recipe so the button is on screen. On an iPhone the Shopping list / Share as card buttons start below the edge; the taller prototype never needed it.
- **DEV**: About → DEV → "Replay tour (new install)" / "Replay tour (update from 1.1)" clear the tour and seen hints and start again.
- Tests: `src/onboarding/__tests__/logic.test.ts` (13). Total 103/103 green.
- Verified:
  - `tsc` clean, `expo export` bundles.
  - In Expo Go on a fresh state (SE Ukrainian, Pro Max English), the tour driven by a temporary auto-"Next" (removed):
    - Collections "1 з 7" ring on the first card.
    - Servings with the "Pro" pill, the recipe scrolled to it.
    - Share as a card, the recipe scrolled to the button.
    - What's at home? with the starter chips on the My Bar tab.
    - Mocktail Finder Pro "7 з 7" centred.
    - Learn more → the paywall with "What can I make" highlighted.
  - After the tour, opening a recipe showed the hint "Keep the ones you love" (pulsing ring on the heart, no dim, Got it) on both phones.
  - Not seen on screen: the update-from-1.1 tour (needs a phone with 1.1 data, or DEV replay), the Pro user without the last step, See Pro, the next-session pause, Reduce Motion — TESTING.md § 8.

## 2026-10-08 · Restore reachable on the smallest iPhone (Claude Code)
- Vlad's review of task 8: on iPhone SE the collection sheet and the paywall are taller than the screen, so the hint and Restore Purchases sit below the edge. Restore must be reachable (App Review).
- Checked on the SE simulator by opening both with a temporary scroll offset to the end (removed): **both already scroll to the end**. The collection sheet's content is in the `BottomSheet` ScrollView, bounded by the sheet's max height. The paywall is a full-screen ScrollView. Restore, the hint and the prices note are all reachable. No layout change was needed for that.
- Fixed while there: scrolled paywall text ran under the status bar and over the clock. The top safe-area inset now sits outside the scroll view.
- Files: `src/screens/PaywallScreen.tsx`. Verified: `tsc` clean; SE screenshots scrolled to the end.

## 2026-10-08 · 1.2 task 8 — F. Paywall, collection sheet, About (Claude Code)
- **`usePaywall()` is real now** (`src/purchases/usePaywall.tsx`, replacing the task-5 stub, same two calls): `openPaywall(feature?)` navigates to the paywall through `navigationRef`; `openCollection(packId)` opens the one `CollectionSheet` drawn by `PaywallProvider` (inside the NavigationContainer in `App.tsx`). Every locked thing from tasks 5–7 now opens them.
- **`PaywallScreen`**: a modal in the root stack, sliding up in 400 ms on the shared easing.
  - Content: ×, app icon 56 (radius 13), "Mocktail Finder Pro" (`obProT`), subtitle, four `FeatureRow`s (the feature that opened it is highlighted and listed first), "Get Pro · {price}", "Everything · {price}", hint, Restore Purchases, prices note + Privacy Policy link.
  - States: 0.6 s minimum price skeleton (`duration.priceSkeleton`) · store unreachable (banner "The App Store is not reachable…", buttons "Not available right now" at 50 %) · purchasing (spinner in the tapped button) · "You have Pro" disabled · Everything hidden when owned. It closes itself once a purchase made from it unlocks Pro.
  - Its own dark-text status bar in light mode: the default light bar was invisible on its white background.
- **`CollectionSheet`** (`BottomSheet`): cover 170, title, description, 4 thumbnails, "Unlock collection · {price}" with a lock, "Everything · {price}" (hidden when owned), hint, Restore. States: locked, purchasing (spinner), unreachable, Everything owned. It closes itself when the collection unlocks.
- **`AboutScreen` complete**:
  - App icon 64 (radius 14), name, version line "Version 1.2.0 (N) · Pro unlocked / · Free". N is the binary's `CFBundleVersion` from `Constants.platform.ios.buildNumber`, set by EAS; Expo Go has none, so the brackets are left out. No new dependency.
  - "Get Pro" for Free only; rows Language, Theme, Restore Purchases, Privacy Policy, Support, Rate on the App Store (`src/constants/links.ts`).
  - "Drinks for the developer" on the tip-panel colour: three identical `TipCard`s (icon, name, StoreKit price or "—" at 50 % when unreachable, spinner while buying, "Thanks!" pill), note "Nothing unlocks".
  - Tip icons hop in a 6 s wave, offsets 0 / 0.35 / 0.7 s, static with Reduce Motion. The prototype's inner details (spinning lemon, bubbles, wiggling straw) are left out: the wave is the brief.
- **DEV switches**: long-press 800 ms on the version line, `__DEV__` only (`usePurchases().dev` is null otherwise). Simulate Pro, Everything, each of the six collections, store unreachable; tour and hints reset follows in task 9. Labels not in the copy doc are English in `src/constants/devLabels.ts` (never shown in TestFlight or the App Store).
- New: `PaywallScreen`, `CollectionSheet`, `TipCard`, icons (`BulletListIcon`, `UsersIcon`, `ImageIcon`, `RestoreIcon`, `ExternalIcon`, `StarIcon`, `TIP_ICONS`), `navigationRef`, tokens (`skeletonOnBrand`, `sizes.appIcon`, `appIconSmall`, `collectionCover`, `tipCard`, `skeletonPrice`, `skeletonHeight`).
- Verified:
  - `tsc` clean; `npm test` 90/90; `expo export` bundles.
  - In Expo Go (store unreachable by design), SE (Ukrainian, light) and Pro Max (English, dark), with temporary triggers removed before this commit:
    - About with the DEV panel, and the tip jar ("—", 50 %).
    - Paywall opened from Servings (row highlighted and first, store banner, both buttons "Not available right now").
    - Paywall from Share card as Pro ("You have Pro", disabled).
    - Collection sheet for Winter Warmers.
  - Not visible in Expo Go: prices, the skeleton, purchasing, "Thanks!". They need StoreKit: a development build with products in App Store Connect, or TestFlight (TESTING.md § 3, § 7).

## 2026-10-07 · Decision: Sora stays, Ukrainian titles in the system font (Vlad)
- Vlad asked why Ukrainian titles look different from English ones. The reason: the bundled **Sora has no Cyrillic** (checked in `Sora_700Bold.ttf`: 378 code points, 0 in U+0400–04FF, no і ї є ґ), so iOS draws Cyrillic in San Francisco. The handoff loads Sora for Latin only, so the prototype does the same.
- This affects only what is set in Sora: the screen titles in the header ("Мій бар", "Улюблені", "Про застосунок"…) and the share card title. The "Mocktail Finder" wordmark is Latin and stays Sora in both languages. Everything else uses the system font anyway.
- **Decision (Vlad, 7 Oct): leave it as it is.** No font change. If it comes back, any Cyrillic display font must be checked for origin first (no Russian foundries such as ParaType).

## 2026-10-07 · 1.2 task 7 — E. My Bar (Claude Code)
- **New third tab "My Bar" / «Мій бар»** (glass icon); Add Recipe moves to fourth. The prototype tab bar is Home · Favourites · My Bar · Add; the task's "rename the third tab" came from Figma ("Kitchen"), and the handoff wins. Header subtitle "Mix with what you have".
- `MyBarScreen` with `SegmentedControl` "What I have | Shopping list":
  - **Free**: a `LockedCard` per segment (own title and text, "Get Pro · {price}", or "Not available right now" and disabled when there is no price) + the "Pro also adds…" line. Never an empty screen. The button goes to `usePaywall().openPaywall('mybar' | 'shop')` (task-8 stub).
  - **Pro, What I have**: `BarSummaryCard` (count, ticked items as removable chips — first 8 then "+N", empty text, Add ingredients, Clear, "Ice, water, sugar and salt are always in."), then "You can make now (N)" and "Missing one ingredient (M)" with "Missing: <ingredient>" in the error colour (`RecipeCard.subtitleColor`). Cards open the recipe in the Home stack.
  - **Pro, Shopping list**: "N items · M ticked" + "Clear ticked"; `CheckRow`s (tap ticks and dims, swipe left → red Delete, VoiceOver delete action), amounts in the current language ("8 частин + 4 частини"); "Share list" → native share sheet as text; empty state with the bag icon.
- `AddIngredientsSheet` (full-height `BottomSheet`): "Your bar" + count + Clear; search "Find an ingredient…" (matches the name on screen and the English one); "Most used" (top 10 by drink count) and the 9 groups (`IngredientGroup`: icon, "a of b ticked" in brand, collapsible, tiles two per row with brand border + tip-panel fill when ticked); "Nothing found."; bottom button "Show N drinks" / "Done". Each opening starts with no search and only Most used open.
- Logic `src/utils/myBar.ts`: `keysOf` (generated table for the 118, keyOf for own recipes), `keyFrequency`, `mostUsed`, `groupItems`, `barResults`, `shownTicks`. Only visible drinks count, so a collection that locks again drops its keys while the ticks stay saved. Ticks persist in `@mocktail-finder/pantry` (`pantry` slice, `STORAGE_KEYS.pantry`; `addKeys` is ready for the tour step).
- My Bar loads the catalogue itself when Home has not yet: opened first, it showed an empty bar until this fix.
- Ukrainian on the smallest iPhone: "Додати інгредієнти" plus "Очистити" do not fit one row, so Clear wraps under the button instead of cutting the label.
- New components: `BarSummaryCard`, `IngredientGroup`, `AddIngredientsSheet`; icons `GlassIcon`, `ChevronDownIcon`, `BagIcon`, `GROUP_ICONS` (prototype outlines). Tokens `sizes.tickCircle`, `sizes.tile`, `sizes.emptyTextWidth`.
- Tests: `myBar.test.ts` (keys, Most used order, groups and search, always-available, can make / missing one, **lime + mint + soda water finds catalogue drinks**, ticks of locked drinks hidden). 90/90 green.
- Verified:
  - `tsc` clean, `npm test` 90/90, `expo export` bundles.
  - In Expo Go, SE (Ukrainian, light) and Pro Max (English, dark), with temporary start tab and DEV Pro (removed before this commit):
    - Free locked card.
    - Pro "Your bar" with 5 ticks → "You can make now (1)" Limeade, "Missing one ingredient (9)".
    - The sheet ("Most used 2 of 10 ticked", "Fruit, veg & juice 3 of 21 ticked", "Show 1 drink").
    - The list ("3 позиції · 1 відмічено", merged amounts).
    - With 2 ticks: "2 інгредієнти" and Missing one (4).
  - Not seen on screen: the red "Missing:" line (below the fold), swipe to delete, the share sheet, persistence across a restart (need taps). TESTING.md § 6 covers them.
- Environment: during this task Xcode updated to 27.0 and blocked simctl and `python3` until its license was accepted. Vlad accepted it. While cleaning test data I uninstalled Expo Go from the SE simulator by mistake; it was reinstalled from the Expo cache and its setting restored. Simulator only.

## 2026-10-07 · Share card: names as in the app (Claude Code)
- Vlad's review of task 6:
  - (1) "Tags cut off on the Ukrainian card": the three-tag limit was already in `095646c`, but the PNGs in `~/Desktop/mocktail-1.2-tasks-5-6/` had been captured before it. Regenerated: three tags in both languages.
  - (2) Ingredient names on the card are now written **as on the recipe screen**, capitals kept ("3 parts  Grenadine", "Ice — …"). Vlad's decision; the prototype lower-cased them.
- Also: spaces inside each ingredient on the card are non-breaking, so the line wraps only between ingredients ("12 / parts" no longer splits).
- `cardIngredientLine` = the recipe's `ingredientLines` joined with "  ·  ". Files: `src/utils/recipeParts.ts`, its test.
- Verified: `npm test` 82/82, `tsc` clean. The cards were captured again on SE (Ukrainian) and Pro Max (English), both 1080 × 1350, and replaced in the Desktop folder (files 10–12).

## 2026-10-07 · 1.2 task 6 — D. Recipe (Claude Code)
- **`RecipeDetailsScreen` rewritten** per README → Screens → Recipe:
  - The photo is 300 high and scrolls with the page (the 1.1 sticky header is gone, as in the prototype). Round back and heart buttons (36, float-button colour). Title card: Title L, tag badges, description (collection drinks; a user recipe's own short text).
  - Ingredients card with the Servings row + `Stepper` 1–12 (starts at the written servings), then the lines in the handoff formats. Steps card with numbered brand circles.
  - Buttons: Add to Favourites ↔ Saved to Favourites (filled ↔ outline, filled heart), **Share Recipe (free)**, Add to shopping list (Pro), Share as card (Pro); own recipe: Edit / Delete as in 1.1.
  - Free: the Servings row and the two Pro buttons at 50 % with a small lock; any tap → `usePaywall().openPaywall('serv' | 'shop' | 'card')`, still the task-5 stub until task 8.
- **Measure and name apart**:
  - `RecipeDetails.parts` from the API. The details cache moves to `@mocktail-finder/details/v2`; v1 is removed on launch and the 58 drinks are fetched again once. A favourite opened before that happens shows at once and upgrades quietly.
  - `Recipe.parts`; Add / Edit Recipe now saves parts and Edit puts amount and name back in their own fields (1.1 recipes keep the old behaviour).
- `src/utils/recipeParts.ts`:
  - `bilingualParts`: [English, Ukrainian] per ingredient — collections from their data, catalogue from the API + Cowork's file, own recipes as typed. A 1.1 line without a split scales only its leading measure ("1 can 7-Up" → "2 cans 7-Up").
  - `ingredientLines`, `cardIngredientLine`, `baseServings`.
- **Shopping list**: `src/utils/shoppingList.ts` (`addToShoppingList`: current servings, ice and water skipped, the same ingredient again → "100 ml + 60 ml" and un-ticked; `itemAmount`, `shoppingListText`), `shoppingList` slice persisted in `@mocktail-finder/shopping-list` (`STORAGE_KEYS.shoppingList`, hydrated with the user recipes). Toast "Added N ingredients" with the plural. The list screen comes with My Bar (task 7).
- **Share as card**: `react-native-view-shot` 4.0.3 (pre-approved; author Gaëtan Renaudeau, France).
  - `ShareCard` draws the 1080 × 1350 design at any scale; `ShareCardSheet` shows the dark preview (title, ×, card, "1080 × 1350", Share) and captures an off-screen copy drawn at 1 / PixelRatio, so the PNG is exactly 1080 × 1350 on every iPhone. Then the native share sheet.
  - Card: photo 1080 × 820 (bundled photo, the user's own, or the no-photo gradient), title Sora Bold 76/90, tags in brand (collection drinks add "· 0.0%"), one ingredient line at the current servings (2 lines max), footer logo + "Mocktail Finder · apps.apple.com/app/id6811610325". Card colours and metrics live in `src/theme/shareCard.ts`.
  - Decision without asking: the card shows at most three tags, like the list cards. Five catalogue tags ran off the line.
- Components: `Button` gained `trailing`, `tone="danger"`, `locked`; `Stepper` gained `dimWhenLocked` (the Servings row dims itself, the stepper must not dim again). New `ShareCard`, `ShareCardSheet`. Logo path exported as `LOGO_GLASS_PATH`.
- Tests: `recipeParts.test.ts` (both languages, × 3 with the ice "a + b", plural units, 1.1 lines, card line, shopping list add / merge / un-tick / share text). 81/81 green.
- Verified:
  - `npx tsc --noEmit` clean; `npm test` 81/81; `npx expo export --platform ios` bundles.
  - In Expo Go (temporary start screen and DEV switches, all removed before the commit):
    - Afterglow as Free on SE (Ukrainian) and Pro Max (English): locked Servings + lock, lines "1 part  Grenadine".
    - As Pro at 3 servings: "3 parts / 12 parts".
    - The card preview in Ukrainian.
    - The captured PNG measured **1080 × 1350 px on both** the @2x SE and the @3x Pro Max.
  - Not done on screen: the native share sheet itself, Photos / WhatsApp (needs a tap / real phone → TESTING.md), adding to the list (logic covered by tests).

## 2026-10-07 · 1.2 task 5 — C. Home and header (Claude Code)
- **Home** (`MocktailFinderScreen`, rewritten), in the handoff order Search → Collections → Category → Filter by Ingredients → Featured Recipes:
  - Collections: a horizontal row of the new `PackCard` (160 wide, cover 160 × 130 radius 16; pill with lock + StoreKit price, a lock alone when the store is unreachable, or ✓ "Unlocked"). "Everything · {price}" right of the title, hidden when owned or when there is no price. The row hides while a search, a category or an ingredient filter is on.
  - Tapping an unlocked collection lists only its drinks: "<collection> · 10 drinks" with "All recipes" back. Any chip leaves the collection; search still works inside it.
  - Category: all 15 chips from 1.1 (Vlad's decision; the prototype's six were a sample) + All + My Recipes, in **one horizontally scrolling row** (`Chip`), with Cowork's Ukrainian chip forms (`COPY_EN_UK.md → Category chips` → `uk.ts tagChip`).
  - Filter by Ingredients: one scrolling row too. It stays multi-select as in 1.1 (the prototype picks one; nothing free is taken away).
  - Featured Recipes with the "Surprise recipe" pill. Unlocked collection drinks join search and filters through `selectVisibleDrinks`.
- **Locked collection / Everything** go through `usePaywall()` (`src/purchases/usePaywall.ts`), a **stub** until task 8 brings the paywall and the collection sheet. Until then those two taps do nothing on screen (a log line in debug builds).
- **Header** (rewritten): gradient from tokens; the logo (`AnimatedMartiniIcon`, the same glass) with its foot on the wordmark baseline; the title in Sora 28/34; only "…" on the right (opens About), or ← on pushed screens. The theme toggle is gone, along with its three English-only VoiceOver strings. Logo bubbles now follow the handoff: 3.4 s loop, rise 9 → −6 units, fade in by 22 % and out after 72 %, four bubbles a quarter cycle apart. With Reduce Motion the bubbles and the splash breathing stand still.
- **About, first part** (pushed over the tabs, new `RootNavigator`: tabs + About, push 340 ms on the shared easing): Language (System (<iPhone language>) / English / Українська) and Theme (System / Light / Dark), each an `OptionSheet` that applies at once and closes. Brought forward from task 8 so the theme, gone from the header, stays reachable; the rest of About comes in task 8. `ThemeContext` now exposes `setMode` (the toggle API is gone). New `AboutRow` / `AboutGroup`.
- New icons `DotsIcon`, `GlobeIcon`, `ThemeIcon`, `ChevronRightIcon`; tokens `unlockedPillBg/Text`, `sizes.packCard/packCover/logo/logoBaseline`.
- `eas.json`: no answer on the development profile, so the default was taken without asking: **(c) leave it as it is** and build for the simulator locally with `npx expo run:ios`.
- Verified: `npx tsc --noEmit` clean; `npm test` 70/70; `npx expo export --platform ios` bundles. In Expo Go, iPhone SE (Ukrainian, light) and iPhone 17 Pro Max (English, dark): Home in the new order; collection covers; lock pills without a price (Expo Go = store unreachable, as designed), so no Everything link; chips in one row; header logo on the baseline. About in both languages and themes. With DEV Everything and Dry January opened (temporary changes, removed before this commit): ✓ Unlocked pills, "Dry January · 10 drinks" + "All recipes", no chip active. Not seen on screen: a price in a pill and the Everything link (they need StoreKit products), the option sheets' tap-through, Reduce Motion.

## 2026-10-07 · 1.2 task 4 — B. purchases, StoreKit 2 (Claude Code)
- `expo-iap` 5.8.2 (pre-approved, author hyochan / hyodotdev, South Korea; its config plugin added to `app.json`). Its docs support Expo SDK 53+ (iOS 15.1+ on SDK 53–54); we are on SDK 54. The Android-only Kotlin setting from its docs is not needed (iPhone-only app), so no `expo-build-properties`.
- `src/purchases/storeKit.ts` is the only file that talks to StoreKit. `isStoreSupported()` is false in Expo Go and off iOS, so every call there answers "unavailable" instead of crashing; the library is `require`d only where it can work.
- `src/purchases/PurchasesContext.tsx` → `usePurchases()`: `{ available, loading, price(id), isPro, ownsEverything, unlockedPacks, purchasing, thankedTips, buy, restore, tip, dev }`. `price(id)` is StoreKit's `displayPrice` or null; null means "Not available right now" (unreachable store, or the product not in App Store Connect yet).
  - On launch (non-blocking): cached owned ids from `@mocktail-finder/entitlements` (`STORAGE_KEYS.entitlements`) are put in the store during the splash, so the first frame is right. Then connect, load products, read current entitlements, save them, and listen for transaction updates.
  - Ask to Buy: toast "Waiting for approval…", stays locked, unlocks when the approved transaction arrives. Refund or revocation (`revocationDateIOS`): locks again silently. Family Sharing: nothing special, shared transactions count.
  - Success: unlock everywhere (Redux `entitlements` → `selectVisibleDrinks`), finish the transaction, toast "Welcome to Pro" (Pro, Everything) or "<collection> unlocked" (in the language on screen). Toasts only for purchases started in this session; replays on launch are silent.
  - Cancelled: silent. Failed: "The purchase didn't go through. Please try again."
  - Restore: `restorePurchases()` (AppStore.sync), then "Purchases restored" or "Nothing to restore". With the store unreachable it says "Not available right now".
  - Tips: consumable, finished at once, the card's "Thanks!" (`thankedTips`) + "Thank you! Cheers […]", can tip again, never an entitlement.
  - DEV switches (`__DEV__` only, `dev` is null otherwise): Pro, Everything, any collection, store down. They add to real ownership and never remove a real purchase. Their UI comes with About (task 8).
- `src/purchases/ownership.ts`: `ownedFromTransactions` (purchased, unrevoked non-consumables; pending and tips excluded), `withDevOverrides`.
- Copy: the pending and failed strings (README → Open questions 1, confirmed 7 Oct) were added to `COPY_EN_UK.md` (`## Purchases: pending and failed`) and to both dictionaries as `pendingToast` and `failedToast`.
- Tests: `ownership.test.ts` (pending, refund, tips, duplicates, DEV overrides, error kinds, Expo Go = store off, dev or App Store build = on). 70/70 green.
- Verified:
  - `npx tsc --noEmit` clean; `npm test` 70/70; `npx expo export --platform ios` bundles.
  - **Expo Go**: no crash; temporary on-screen readout showed `available=false`, prices null; with DEV Everything → `pro=true`, 6 collections, **118 visible drinks**.
  - **Native build**: `npx expo run:ios` (local Debug build for the iPhone 17 Pro Max simulator; `ios/` is git-ignored) compiled `ExpoIap 5.8.2` + `openiap 3.6.1` with **0 errors, 0 warnings**. The app launches, and the device log shows StoreKit 2 at work (`TransactionUpdateStart`, `Products_SK2`, `TransactionQuery`), with no crash. Products are not in App Store Connect yet, so no prices load. Real purchases are for TestFlight + sandbox (TESTING.md § 3).
  - Prebuild rewrote the `ios` / `android` npm scripts to `expo run:*`; restored. It did not change `app.json`.
- The temporary readout on Home was removed before this commit.

### Open question (task 4)
- `eas.json` already has a `development` profile with `developmentClient: true`, which needs the `expo-dev-client` package. That package is not installed and not pre-approved. Options: (a) add `expo-dev-client`; (b) drop `developmentClient` from the profile (a plain Debug simulator build that loads JS from Metro); (c) keep building locally with `npx expo run:ios`, which works now without anything new. Until Vlad picks, nothing changes in `eas.json`.

## 2026-10-07 · Removed the unused TabBar (Claude Code)
- `src/components/TabBar.tsx` deleted with Vlad's ok (task 2 → Open question 3). It was a 1.0 leftover that nothing imported; the tab bar is `src/navigation/TabNavigator.tsx`. Verified: no import anywhere, `npx tsc --noEmit` clean.

## 2026-10-07 · Ukrainian for the 1.1 strings (Claude Code)
- Cowork added `## Strings from 1.1 not in the handoff` to `COPY_EN_UK.md` (28 rows incl. `a11yBack`, `a11yShuffle`). They are now in `src/i18n/uk.ts`, and the English in the doc matches `en.ts` word for word. This answers task 2 → Open question 1.
- Still English-only: the three VoiceOver labels of the header theme toggle (`a11yThemeToDark`, `a11yThemeToLight`, `a11yThemeHint`), which go away with the toggle in task 5.
- Cowork also added `## Category chips` (Ukrainian chip forms for all 15 tags; Home keeps all 15). Applied in task 5, as decided (task 2 → Open question 2).
- Files: `design_handoff_mocktail_1.2/COPY_EN_UK.md` (Cowork's sections), `src/i18n/en.ts` (comments), `src/i18n/uk.ts`, `src/i18n/__tests__/i18n.test.ts`, `TESTING.md`.
- Verified: `npx tsc --noEmit` clean; `npm test` 62/62 (the "every key in Ukrainian" test now allows only the three toggle labels).

## 2026-10-07 · 1.2 task 3 — A. data: collections, ingredient keys, photos, amounts (Claude Code)
- **Collections**: `src/data/packs/<packId>.json` ×6, copied verbatim from `recipes.json` (byte-compared), both languages, ice lines as in the JSON. `src/data/packs/index.ts`: `PACKS`, `packToRecipe`, `findPackRecipe`, `ALL_PACK_RECIPES` (60). A collection drink is an ordinary `Recipe` with id `pack:<packId>:<recipeId>`, so favourites and share already work with it. `Recipe` gained three optional fields: `steps` (86 collection steps hold more than one sentence, so splitting `instructions` would break them), `packId`, `description`.
- **Photos**: 60 files in `assets/packs/<packId>/` (700 px as delivered, 2.2 MB); `src/data/packPhotos.ts` (`packPhoto(id)`, `packCover(packId)`); `recipeImageSource` checks them after the catalogue photos.
- **Store**: new `catalogue` slice (the 58 API drinks + `loadCatalogue()` thunk with the details fill-in; Home and Surprise used to fetch on their own), `packs` slice (all 60, from the first frame), `entitlements` slice (owned product ids; empty until task 4 fills it from StoreKit). `src/store/selectors.ts`: `selectVisibleDrinks` = own (newest first) + catalogue + unlocked collections, `selectIsPro`, `selectUnlockedPacks`. Home and Surprise now read `selectVisibleDrinks`. Surprise also no longer spins forever when the list fails to load.
- **Purchases groundwork** (needed by the selector): `src/purchases/products.ts` (the ids from TASKS.md) and `entitlements.ts` → `deriveEntitlements(owned)`: isPro = pro || everything; a collection is open with Everything or its own product; tips unlock nothing.
- **Ingredient keys**: `src/utils/ingredientKeys.ts` — `keyOf` (the prototype's rules, same order), `drinkKeys`, `ALWAYS_AVAILABLE` (ice, water, sugar, salt). `src/data/ingredients.ts` is **generated** once (script not committed): the 9 My Bar groups and `DRINK_KEYS` for all 118 drinks (91 keys in use, each one in a group and named in both languages).
- **Amounts**: `src/utils/measures.ts` — `scaleAmount(text, servings, lang)` (integers, decimals, ½ ¼ ¾ ⅓ ⅔ ⅛, "1 1/2", ranges, both parts of "a + b"; unit words agree, Ukrainian 1 / 2–4 / 5+ and the fraction form; decimal comma in Ukrainian), `formatQuantity`, `formatIngredientLine` (the three formats). Not scaled: percentages, °, cm/inch, "12:00", and times ("20 s", "12 с", "5 min", "хв"). The README asks for times; the prototype's own code does not skip them, so this one rule is added on top. Unit forms are the prototype's lists, kept in `measures.ts`; the plural rule is the i18n one.
- **Tags**: collection drinks use two tags 1.1 did not have, Bitter and Herbal (3 drinks). Added to `DrinkTag` and both dictionaries («Гіркий», «Трав'яний», from mf-data.js). They are not Category filters and not choices in Add Recipe.
- Share text: headings now come from the dictionary, so English reads "Preparation Steps:" where 1.1 said "Instructions:". Written steps are kept whole.
- Jest config: `transformIgnorePatterns` for Redux/immer/i18n-js and `jest.setup.js` with AsyncStorage's own mock.
- Tests (61, all green): `measures.test.ts` (README examples, plus **parity with the prototype's `scale()` on every amount in recipes.json × 1, 2, 3, 12 servings, both languages**), `ingredientKeys.test.ts` (parity with the prototype's `keyOf` on every ingredient name, the generated table still matches, every key grouped and named), `entitlements.test.ts`, `selectors.test.ts` (**Everything on → 58 + 60 = 118 drinks**; one collection → +10; locking again → back), `recipeText.test.ts`, collection drinks in `localizeRecipe.test.ts`.
- Verified: `npx tsc --noEmit` clean; `npm test` 61/61; `npx expo export --platform ios` bundles all 60 `assets/packs` photos. In Expo Go: Home and Surprise load from the store (Surprise from a cold start too); a collection drink opened through a temporary start screen (restored before the commit) shows its bundled photo, the Ukrainian text on SE and the English on Pro Max, and the ice line "Ice — 100 g for shaking + 80 g for serving". The DEV "Everything" switch arrives with task 4; until then the 118 is proven by the selector test.

## 2026-10-07 · 1.2 task 2 — localisation foundation, English + Ukrainian (Claude Code)
- Dependencies (pre-approved): `expo-localization` ~17.0.9 (+ its config plugin), `i18n-js` ^4.5.4; dev: `jest` ~29.7, `jest-expo` ~54.0, `@types/jest`. `npm test` runs Jest. Decision without asking: Jest came in now rather than task 3, so plurals and language choice have tests from the start.
- `src/i18n/en.ts`, `uk.ts` are **generated** from `COPY_EN_UK.md` (all 192 keys, plural forms en one/other, uk one/few/many). Tag names (card form + Category-chip form) and the ingredient-key names come from `reference/mf-data.js`, the handoff's own dictionaries. The generator was a one-off script and is not committed. If the copy doc changes, edit the `.ts` files the same way.
- `src/i18n/index.ts`: `translate`, `pluralize`, `pluralCategory`, `resolveLanguage` (System = Ukrainian only when the iPhone language is Ukrainian). `src/context/LanguageContext.tsx`: `useLanguage()` → `{ lang, setting, setSetting, t, plural }`. The setting lives in AsyncStorage `@mocktail-finder/language` (`STORAGE_KEYS.language`) and is read during the splash with the theme. The switch itself arrives with About in task 8.
- Catalogue in Ukrainian: `src/i18n/localizeRecipe.ts` lays `src/data/uk/drinks.json` over a drink **at render**, field by field (name, ingredient lines, instructions); any missing id or field stays English. Stored data (favourites, details cache) stays English, so switching language needs no migration, and filters keep matching the English text. Tag subtitles and badges are translated too. Search matches the shown language and English. Checked: all 58 ids present, and the ingredient count and order match the catalogue in `recipes.json`.
- Every 1.1 screen goes through `t()`: tabs, header, search, Category / ingredient chips, Featured, Surprise, recipe details, Favourites, Add / Edit Recipe, photo action sheet, camera alert, delete alert, share text (now in the language on screen).
- `app.json`: `ios.infoPlist.CFBundleLocalizations = ["en", "uk"]`, `CFBundleDevelopmentRegion = "en"`.
- **Behaviour taken from the handoff** (it wins over 1.1):
  - Add Recipe needs a name, an ingredient and a step, with one toast "Add a name, an ingredient and a step." (was: two "Error" alerts, steps optional).
  - Saving shows the toast "Recipe saved" (was an alert with OK). Deleting shows "Recipe deleted", and the alert text is "Delete this recipe?" / "It will be removed from My Recipes and Favourites."
  - Favourites, empty: heart icon + one line `favEmpty` (the 1.1 title and "Discover Recipes" button are gone; the prototype has neither).
  - The favourite button reads "Saved to Favourites" when on (was "Remove from Favourites"). A tap still removes it.
  - "No recipes match these filters." → `noMatch`.
- Numbers: nothing to convert yet. 1.1 shows amounts as given (API English or Cowork's Ukrainian, already metric with a comma); the decimal comma for scaled amounts comes with `scaleAmount` in task 3. Prices stay StoreKit's.
- Tests: `src/i18n/__tests__/i18n.test.ts` (language choice, plural categories incl. 11–14 and fractions, `{n}` filling, fallback, every handoff key present in Ukrainian), `localizeRecipe.test.ts` (Afterglow in uk, per-field fallback, user recipes untouched, search). 19 tests green.
- Verified: `npx tsc --noEmit` clean; `npm test` 19/19; `npx expo export --platform ios` bundles. In Expo Go, iPhone SE set to Ukrainian (system language, setting `system`) vs iPhone 17 Pro Max in English: Home, Recipe (Afterglow → «Афтерглоу», «1 частина Гренадин»), Surprise, Favourites (empty), Add Recipe are Ukrainian, and nothing is clipped at SE width. To reach the screens without a tap, the navigators' start screen was changed temporarily and restored before the commit. Not checked on screen: "restart keeps it" for an explicit choice (no switch until task 8), and the alerts/toasts (they need a tap).
- Note for later: on SE, five Ukrainian tag badges take three rows in the recipe's sticky header. Task 6 rebuilds that card.
- The iPhone SE simulator is left in Ukrainian (system language) for the next tasks.

### Open questions (task 2)
1. **1.1 strings with no entry in `COPY_EN_UK.md`**: they show in English in both languages until Cowork adds the Ukrainian (keys in `src/i18n/en.ts`, block "1.1 strings…"): `loadError` "Couldn't load recipes. Check your internet connection and try again." · `recipeLoadError` "Couldn't load this recipe. Check your connection and try again." · `loadingRecipes` "Loading recipes…" · `loadingRecipe` "Loading recipe…" · `loadingDetails` "Loading drink details…" · `noRecipes` "No recipes found." · `tryAgain` "Try again" · `back` "Back" · `browseMore` "Browse more" · `randomPick` "Random pick" · `noIngredients` "No ingredients listed." · `noSteps` "No steps written for this recipe." · `changePhoto` "Change photo" · `removePhoto` "Remove" · `saving` "Saving…" · `saveChanges` "Save Changes" · `photoLibraryError` "Couldn't open your photos" · `cameraError` "Couldn't open the camera" · `pleaseTryAgain` "Please try again." · `photoSaveErrorTitle` "Couldn't save the photo" · `photoSaveErrorText` "The recipe was not saved. Please try again." · `cameraOffTitle` "Camera access is off" · `cameraOffText` "To take a photo for your recipe, turn on Camera for Mocktail Finder in Settings." · `openSettings` "Open Settings" · `shareIntro` "{name} — a non-alcoholic recipe from Mocktail Finder" · `shareGet` "Get Mocktail Finder: {url}" · VoiceOver: `a11yBack` "Go back", `a11yShuffle` "Another random recipe", and the three theme-toggle labels (these go away with the toggle in task 5).
2. The Category chips of 1.1 have 15 tags. The handoff gives a separate Ukrainian chip form ("Цитрусові") only for Iced, Frozen, Hot, Citrus, Tropical, Berry and Savoury; the others use the card form ("Фруктовий"). The prototype's Home shows only six categories. Task 5 settles which chips Home keeps.
3. `src/components/TabBar.tsx` is unused (1.0 leftover, not imported anywhere). Delete it? Not deleted without Vlad's ok.

## 2026-10-07 · Expo packages updated to the SDK 54 versions (Claude Code)
- `npx expo install --fix`, okayed by Vlad: `expo` ~54.0.33 → ~54.0.37, `expo-constants` ~18.0.13 → ~18.0.14, `expo-file-system` ~19.0.22 → ~19.0.24, `expo-font` ~14.0.11 → ~14.0.12. Patch updates inside SDK 54, no new dependency.
- Expo added `"expo-font"` (no options) to `plugins` in `app.json`. Kept: the Sora fonts are still loaded at runtime with `useFonts`, so nothing changes in behaviour.
- `npm audit` reports advisories in transitive dev/build packages. Not touched: `npm audit fix --force` would move packages off the SDK 54 versions.
- Files: `package.json`, `package-lock.json`, `app.json`.
- Verified: `npx expo install --check` reports up to date; `npx tsc --noEmit` clean; `npx expo export --platform ios` bundles.

## 2026-10-07 · 1.2 task 1 — tokens and shared primitives (Claude Code)
- **Tokens** (README → Design tokens), no screen changed yet:
  - `src/theme/colors.ts`: light + dark for the 1.1 tokens the app had not named (`border`, `textMuted`, `brand`, `onBrand`, `scrim`, `headerGradient`, `headerSubtitle`, `mint50`, `mint500`) and the 1.2 ones (`tipPanel`, `toastBg`, `toastText`, `floatButton`, `tabbarBg`, `sheetBg`, `coachDim`, `coachRing`). Also `onGradient` (white on the gradient/error), `onGradientFill` (the translucent "…" button) and `shadow`, so no hex is left for screens to type. The old 1.1 names stay until each screen is rebuilt (tasks 5–8).
  - `typography.ts`: `type.titleL/M/S, body, bodyS, label, caption, button, pill, wordmark, cardTitle`.
  - `spacing.ts`: scale now 4·8·12·16·20·24·32·48 (`sm` 12 and `ml` 20 added, `screen` 24), `radius`, `sizes` (control sizes, icon sizes, stroke weights), `opacity`, `shadows`.
  - New `motion.ts`: durations (push 340, sheet 360, paywall 400, scrim 300, toast 200 + 2000, pulse 1600, logo 3400, tip wave 6000, DEV long-press 800, price skeleton 600), `easing` = bezier(.2,.8,.2,1), `useReduceMotion()`.
- **Components** (`src/components/`): `Toast` (+ `ToastProvider`, `useToast()`, `ToastOutlet`), `BottomSheet`, `OptionSheet`, `SegmentedControl`, `Stepper` (enabled / locked), `CheckRow` (default / ticked / swiping), `Chip` (+ removable), `LockedCard`, `FeatureRow` (+ highlighted), `SectionTitle` (+ pill, link, detail). Also, okayed by Vlad: `Button` (filled / outline / text, disabled, busy, compact) and `Pill` ("New" / "Pro"). Icons: `LockIcon`, `CheckIcon`, `PlusIcon`, `MinusIcon`.
- `App.tsx`: `ToastProvider` inside the theme, root `ToastOutlet` above navigation.
- Decisions without asking:
  - Sheets use the native `Modal`, so VoiceOver cannot reach the screen behind them and they cover the tab bar. A toast fired from a sheet (Restore on the collection sheet) would sit under the modal, so each open sheet mounts its own `ToastOutlet` and the toast draws in the topmost one.
  - Swipe to delete uses gesture-handler's `Swipeable` (plain `Animated`), so no `react-native-reanimated`.
  - With Reduce Motion, sheets and toasts fade instead of sliding. None of this task's components loop.
  - VoiceOver: the sheet grabber is a "Close" button; `CheckRow` offers "Delete" as a VoiceOver action because VoiceOver cannot swipe.
- **Copy added outside the handoff:** Cowork added a `## Accessibility` section to `design_handoff_mocktail_1.2/COPY_EN_UK.md` (7 Oct): `a11yRemove` "Remove {name}" / «Прибрати {name}», `a11yFewer` "Fewer servings" / «Менше порцій», `a11yMore` "More servings" / «Більше порцій», `a11yClose` "Close" / «Закрити», `a11yDelete` "Delete" / «Видалити». The components take them as props; they enter the dictionaries in task 2.
- Verified: `npx tsc --noEmit` clean. A throwaway `DevPrimitivesScreen` was run in Expo Go on iPhone SE (3rd gen) and iPhone 17 Pro Max, light and dark: chips, segmented control, steppers (enabled / locked), check rows, buttons (incl. disabled and busy), feature rows, locked card, toast and the Theme option sheet all render as in the prototype. Screenshots are in `~/Desktop/dev-primitives/`, and Vlad reviewed them. The screen was deleted before this commit. Not seen on screen: the swiping state of `CheckRow` and the sheet's drag-to-close (both need a finger).
- Simulator setup, so the next sessions can screenshot without a tap: on both simulators the `exp://` scheme is pre-approved for Expo Go (`com.apple.launchservices.schemeapproval.plist`), and Expo Go's first-run menu is marked as seen (`EXHomeIsNuxFinishedDefaultsKey`).

## 2026-10-07 · 1.2 task 0 — branch, version, spec in the repo (Claude Code)
- Branch `release/1.2` created from `main` at `54056b7` (1.1.0 build 5, tag `v1.1.0`); `main` and `release/1.1` untouched.
- `app.json`: `expo.version` → `1.2.0`. Build number not touched (EAS, `appVersionSource: remote`).
- `CLAUDE.md`: push rule now names `release/1.2`; "Current status" says 1.2 is in progress on `release/1.2` (Cowork's other edits to the file kept as they were).
- Committed the spec `design_handoff_mocktail_1.2/` (126 files, 13 MB; the prototype HTML alone is 7 MB), `TASKS.md`, `TESTING.md` (Cowork's skeleton) and `src/data/uk/drinks.json`.
- Decision without asking: `src/data/uk/drinks.json` goes in this commit rather than task 2 — task 2 already treats it as "in the repo", and it is data, not code.
- Verified: `src/data/uk/drinks.json` parses, 58 ids; `recipes.json` parses, 58 catalogue drinks + 6 packs; handoff scanned for keys/secrets — none; `npx tsc --noEmit` clean.

## 2026-09-24 · 1.1 is live (Claude Code)
- **1.1.0 (build 5) released on the App Store on 24 September 2026:** https://apps.apple.com/app/id6811610325
- Task 7 in `TASKS.md` ticked — the whole 1.1 queue (tasks 0–7) is now closed. What shipped: delete and edit your own recipes, camera for recipe photos, 58 bundled drink photos, a remembered theme (system/light/dark), UK spelling, opaque sticky headers and the photo scrim.
- `release/1.1` merged into `main` and tagged `v1.1.0`; `main` again holds exactly what is on the App Store.
- Next work starts from a fresh branch off `main`. `release/1.1` can stay as a record of this cycle.

## 2026-09-23 · 1.0 is live; App Store link wired into 1.1 (Claude Code)
- **1.0.0 (build 4) was approved on 22 September and is on the App Store:** https://apps.apple.com/app/id6811610325
- GitHub Release published from the existing tag, no new tag created: https://github.com/Vladyslav-XD/mocktail-finder/releases/tag/v1.0.0-build4
- `APP_STORE_URL` in `src/utils/recipeText.ts` filled in, so every shared recipe now ends with "Get Mocktail Finder: https://apps.apple.com/app/id6811610325". Until today the share text simply left that line out.
- `app.json`: `expo.version` → `1.1.0`. `ios.buildNumber` confirmed absent (removed in task 5) — EAS assigns the build number remotely.
- `README.md`: App Store link added under the case-study link.
- Repository is now `Vladyslav-XD/mocktail-finder` on GitHub. The local `origin` still pointed at the old `filon_cross_final_project` URL (it worked only because GitHub redirects); repointed to the new URL.
- Branches: `main` = released state (`2f32cfb`, tag `v1.0.0-build4`), `release/1.1` = this work, `archive/course-2026` = the old course history.
- Verified: `npx tsc --noEmit` clean; share text checked by running the same `buildShareMessage` logic in Node.
- **Task 7 stays open on purpose** — the production build, TestFlight on a real iPhone (camera!) and the submission are a separate step, and the 1.1 tap-through checks from tasks 1–6 are still unverified by hand.

## 2026-09-18 · task 6 — bundled drink photos wired in (Claude Code)
- New `src/utils/recipeImage.ts` with one function, `recipeImageSource(id, imageUrl)`: the bundled photo when `drinkPhoto(id)` has one, otherwise `{ uri: resolveImageUri(imageUrl) }`. Putting the choice in one place keeps the four call sites identical and leaves user photos untouched (their ids are timestamps, never TheCocktailDB ids).
- Used in `RecipeCard` call sites (`MocktailFinderScreen`, `FavouritesScreen`) and directly on `RecipeDetailsScreen` and `RandomScreen`. `RecipeCard` already accepted a ready image source, so the component itself did not change; `resizeMode="cover"` everywhere as before.
- Share text left alone on purpose: it shares `recipe.imageUrl`, still the TheCocktailDB web address. A bundled file has no URL a recipient could open.
- `assets/drinks/` (58 files, 3.1 MB) committed here. `src/data/drinkPhotos.ts` slipped into the task 2 commit by accident — harmless, nothing imported it until now.
- Verified: `npx tsc --noEmit` clean; `npx expo export --platform ios` bundles all 58 `assets/drinks` images (counted in the export output). How they look on screen, and list scrolling, still want a human pass.

## 2026-09-18 · task 5 — small fixes (Claude Code)
- (a) "Add to Favourites" / "Remove from Favourites" — UK spelling, on both `RecipeDetailsScreen` and `RandomScreen` (the Random screen had the same two strings; the task only named the details screen).
- (b) `ios.buildNumber` removed from `app.json`; EAS owns the build number (`appVersionSource: remote`).
- (c) Sticky header: the header was transparent, so the scrolling list showed through the 12px gutters either side of the title card. Fix is one line — the header container now paints `colors.background` and pads `spacing.s` at the bottom, so content disappears under it cleanly and the card keeps its shadow. Same fix on `RandomScreen`, which has the identical header.
- (d) New `src/components/PhotoScrim.tsx`: a short dark fade over the top of the hero photo on both screens, so the light status bar survives a pale drink photo. Chosen over switching the bar style by image brightness — that needs to decode every image and still flickers.
- Files: `app.json`, `src/screens/RecipeDetailsScreen.tsx`, `src/screens/RandomScreen.tsx`, `src/components/PhotoScrim.tsx`.
- Verified: `npx tsc --noEmit` clean, `npx expo export --platform ios` builds, app runs. (c) and (d) are visual and were not seen on screen — this session cannot open a recipe in the simulator; worth a glance when you next tap through.

## 2026-09-18 · task 4 — remember the theme (Claude Code)
- `ThemeContext` now holds three modes: `system | light | dark`. `theme` (what is drawn) stays what every screen reads, so no screen changed — only `Header` knows about modes. Saved under `STORAGE_KEYS.theme` (`@mocktail-finder/theme`).
- `loadThemeMode()` is awaited in `App.tsx` inside the same `Promise.all` as the store and the details cache, and passed to `ThemeProvider` as `initialMode` — the app opens in the saved theme with no flash.
- **Way back to "system":** press and hold the header toggle. A tap switches light ↔ dark explicitly (that is what a tap always did); a long press hands control back to iOS. While the app is following the system, a small white dot sits on the toggle — without it "system" and "light" would look identical. A third tap state was the alternative, but it makes the everyday light ↔ dark tap a three-way cycle, which is worse for the common case.
- Files: `src/context/ThemeContext.tsx`, `src/components/Header.tsx`, `src/storage/storage.ts`, `App.tsx`.
- Verified: `npx tsc --noEmit` clean, `npx expo export --platform ios` builds, app runs in the simulator and the system dot shows on the toggle. Persistence across a restart still wants one human check.

## 2026-09-18 · task 3 — camera for recipe photos (Claude Code)
- `app.json`: `cameraPermission` text set on the `expo-image-picker` plugin ("Mocktail Finder uses the camera only to take a picture for a recipe you create. Photos stay on your device."); `photosPermission` unchanged, `microphonePermission` still false. This string is what iOS shows in the permission dialog, so it ships with the next build — a JS reload will not pick it up.
- `takeRecipePhoto()` in `src/utils/recipePhotos.ts`: `requestCameraPermissionsAsync()` then `launchCameraAsync({ quality: 0.7, exif: false })`. On refusal it explains and offers "Open Settings" (`Linking.openSettings()`) — after the first refusal iOS never asks again, so Settings is the only way back.
- Add Photo / Change photo now open an `ActionSheetIOS` sheet: Take Photo / Choose from Library / Cancel. Android keeps the library path (no sheet).
- Files: `app.json`, `src/utils/recipePhotos.ts`, `src/screens/AddRecipeScreen.tsx`.
- Verified: `npx tsc --noEmit` clean, `npx expo export --platform ios` builds.
- **Needs a real iPhone via TestFlight:** the simulator has no camera, so "Take Photo", the permission dialog and its wording can only be checked there. The Privacy Policy page on vladfilon.com still needs one sentence about the camera (Cowork's side); App Privacy stays "Data Not Collected".

## 2026-09-18 · task 2 — edit own recipe (Claude Code)
- "Edit" sits next to "Delete" in one row on the details screen (both outlined, Delete in `colors.error`). Added `PencilIcon`.
- **Where Edit lives.** `AddRecipeScreen` is registered a second time, in `StackNavigator` as `EditRecipe`, and pushed on top of the recipe with a `recipe` param. Going through the Add Recipe *tab* instead would have left the param stuck on that tab — tap "Add Recipe" later and you would still be editing the old recipe. A pushed screen is a fresh instance every time, so the form simply initialises from the param and Back returns to the recipe.
- `Header` gained an optional `onBack` (back arrow replacing the martini mark); only the Edit screen passes it. Save button reads "Save Changes", title "Edit Recipe".
- `updateRecipe` added to `myRecipesSlice` (replaces in place, keeps id and list position). `RecipeDetailsScreen` now reads the recipe from the store when it is a user recipe and falls back to the route param — that is what makes an edit visible immediately.
- Favourites: `FavoritesContext.updateFavorite` refreshes a favourited copy after an edit; without it Favourites kept the old name and photo. Not in the task, but the stale copy was visible in the UI.
- Photo on edit: the form starts with the recipe's own photo (the stock fallback is not treated as one). Keep it → nothing happens; replace it → `persistRecipePhoto` writes over the same `<id>.jpg` (it now deletes the destination first, because a copy onto an existing file fails on iOS); remove it → file deleted, recipe falls back to the stock image.
- Ingredients round-trip: a saved line ("50 ml lime juice") goes back into the *name* field with the amount left empty — splitting it into amount + name again would only guess wrong and mangle what the user typed.
- Files: `src/screens/AddRecipeScreen.tsx`, `src/screens/RecipeDetailsScreen.tsx`, `src/navigation/StackNavigator.tsx`, `src/constants/screens.ts`, `src/store/myRecipesSlice.ts`, `src/context/FavoritesContext.tsx`, `src/components/Header.tsx`, `src/components/icons/index.tsx`, `src/utils/recipePhotos.ts`.
- Verified: `npx tsc --noEmit` clean, `npx expo export --platform ios` builds, app reloads in the simulator with no error screen. The tap-through (edit → save → values persist after restart) still needs a human, same reason as task 1.

## 2026-09-18 · task 1 — delete own recipe (Claude Code)
- `RecipeDetailsScreen`: "Delete Recipe" below "Share Recipe", shown only when the id is in the `myRecipes` store (`useSelector`), so TheCocktailDB drinks never get it. Outlined in `colors.error`, not filled — destructive but not the loudest button on the screen. Confirmation via `Alert.alert` ("Delete this recipe?" / Cancel / Delete, destructive style). On confirm, in this order: `deleteRecipePhoto(recipe.imageUrl)` → remove from favourites if saved → `dispatch(removeRecipe(id))` → `navigation.goBack()`. Photo first: once the recipe leaves the store nothing points at the file any more.
- Added `TrashIcon` to `src/components/icons/index.tsx` (the set had none). Light `colors.error` changed `#ff0000` → `#DC2626`: the token was unused anywhere, and pure red on white is harsh.
- `styles.shareBtn` bottom margin `xxl` → `m` so Share and Delete sit as one pair; the scroll view already pads 100 at the bottom.
- Files: `src/screens/RecipeDetailsScreen.tsx`, `src/components/icons/index.tsx`, `src/theme/colors.ts`.
- Verified: `npx tsc --noEmit` clean, `npx expo export --platform ios` builds the bundle, app launches in the iPhone 17 simulator with the new code (home list and navigation fine).
- **Not yet verified by hand:** the tap-through (create a recipe with a photo → delete → photo file gone, list updates). This session cannot tap in the simulator — macOS assistive access is not granted to the terminal — so Vlad or Cowork should run that once.

## 2026-09-18 · task 0 — tag the reviewed state (Claude Code)
- Annotated tag `v1.0.0-build4` created on `2f32cfb` ("Character tags, real filters, recipe photos") — the commit Apple is reviewing as 1.0.0 build 4. Tag is local only; not pushed (needs Vlad's ok, and the GitHub remote still has old history).
- Branch `release/1.1` created from `2f32cfb` and checked out; `master` is left untouched at the reviewed state. All 1.1 work goes on `release/1.1`.
- Files: `TASKS.md`, `STATUS.md` (this entry), plus `CLAUDE.md` committed for the first time — all three were untracked until now.
- Still untracked on purpose: `assets/drinks/` and `src/data/drinkPhotos.ts` (they go in with task 6, as the queue asks), and the `Claude outputs/` folder (working screenshots/notes — Vlad decides whether it belongs in the repo).
- Verified: `git tag -l` shows the tag, `git show v1.0.0-build4` points at `2f32cfb`, `git branch --show-current` = `release/1.1`.

## 2026-09-17 · drink photos ready (Cowork)
- Vlad generated 58 photos (2048×2048 JPEG, consistent studio style) in `~/Desktop/Mocktail Finder 1.1/photos/`. Cowork resized them to 900×900 JPEG q82 → `assets/drinks/<id>.jpg` (58 files, 2.9 MB total) and generated `src/data/drinkPhotos.ts` (`drinkPhoto(id)`). Verified: every one of the 58 TheCocktailDB ids has a file, no extras, `npx tsc --noEmit` clean. Task 6 in TASKS.md is unblocked — wiring the map into the screens is Claude Code's part.

## 2026-09-17 · setup (Cowork)
- 1.0 (1.0.0 build 4) is in App Review; reply to Apple's "Information Needed" sent 16 Sept, waiting. No 1.1 code written yet.
- Added `CLAUDE.md`, `TASKS.md`, `STATUS.md`. Claude Code takes the queue in `TASKS.md`; Cowork handles App Store Connect, texts, screenshots and drink photos.
