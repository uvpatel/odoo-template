
# Dayflow — Design System (Minimal Editorial, sidebar edition)

Version 1.0 · Light and dark themes · Desktop-first, responsive to mobile

A calm, editorial HR dashboard. Content is separated by hairlines instead of cards, numbers are set in a serif so the key figures read first, and colour is kept to one accent. This document turns the "Minimal Editorial" concept into a spec for a **left-sidebar layout** in both **light** and **dark** modes.

---

## 1. Principles

1. **Numbers lead.** Hours worked, % on duty, days left and net pay are the heroes. They use the serif display face at large sizes.
2. **Rules, not boxes.** Sections are divided by 1px hairlines. No card backgrounds, no shadows. Elevation comes from spacing.
3. **One accent.** Ink-blue is the only brand colour. Amber is reserved for "needs attention" and Late. Green is used only for Present.
4. **Colour never carries meaning alone.** Every status has a dot **and** a text label. Charts use position, length, and labels.
5. **Content first, chrome quiet.** The sidebar shares the page ground, separated by a hairline. It never competes with the content.
6. **Dark mode is designed, not inverted.** Surfaces are warm near-black, the accent is lightened, and display weight is reduced.

---

## 2. Layout

### 2.1 Desktop (≥ 1280px)

```
┌──────────────┬─────────────────────────────────────────────────────────┐
│ SIDEBAR 264  │ TOP BAR (64)   search ··············· bell  avatar      │
│              ├─────────────────────────────────────────────────────────┤
│ Dayflow      │  Thu, Nov 26 · Admin / HR Specialist                    │
│ People ops   │  Good afternoon, Alex.                                  │
│              │  subtitle                                               │
│ TODAY        │                                                         │
│  Dashboard * │  ┌───────── main (2fr) ────────┐ ┌──── rail (1fr) ───┐  │
│ MY WORKDAY   │  │ Today's shift               │ │ Needs attention   │  │
│  Attendance >│  │ Attendance pulse            │ │ Payroll           │  │
│  Time off  > │  │ Leave balances              │ │                   │  │
│  My profile  │  └─────────────────────────────┘ └───────────────────┘  │
│ COMPANY      │  Recent activity (full width)                           │
│  Payroll   > │                                                         │
│ ──────────── │                                                         │
│ (AM) Alex M. │                                                         │
└──────────────┴─────────────────────────────────────────────────────────┘
```

| Region      | Spec                                                                                                                           |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Sidebar     | 264px wide, full height, same background as the page, 1px right hairline (`--rule`)                                          |
| Top bar     | 64px tall, content-aligned, 1px bottom hairline                                                                                |
| Content     | `max-width: 1080px`, centred in the space beside the sidebar, side padding `clamp(16px, 3vw, 40px)`, top 48px, bottom 80px |
| Main / rail | Flex row, `gap: 64px`. Main `flex: 2 1 560px`, rail `flex: 1 1 300px`, both `min-width: 0`                             |
| Section gap | 64px between sections, 24px inside                                                                                             |

### 2.2 Breakpoints

| Width      | Behaviour                                                                                                                                                               |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ≥ 1280    | Sidebar 264 fixed. Main and rail side by side                                                                                                                           |
| 1024–1279 | Sidebar 232. Rail drops below main and splits into two columns (Needs attention, Payroll)                                                                               |
| 768–1023  | Sidebar becomes an off-canvas drawer (opened from a menu button in the top bar). One column                                                                             |
| < 768      | One column, top bar holds menu, search icon, bell, avatar. Display numerals scale down (§4). Leave balances stack to one column. Timeline labels stay on three corners |

Grids use `repeat(auto-fit, minmax(min(<min>px, 100%), 1fr))` so they never overflow on a phone.

---

## 3. Colour tokens

Tokens are semantic. Components never reference raw hex values.

### 3.1 Light

| Token               | Hex         | Use                                        | Contrast on `--bg` |
| ------------------- | ----------- | ------------------------------------------ | -------------------- |
| `--bg`            | `#FAF7F2` | Page and sidebar ground                    | —                   |
| `--surface-hover` | `#F4EFE6` | Row and nav hover                          | —                   |
| `--surface-tint`  | `#EFE8DA` | Active nav item, avatars                   | —                   |
| `--ink`           | `#1E1A16` | Primary text, rules-strong, primary button | 16.2                 |
| `--muted`         | `#6B6358` | Secondary text, labels                     | 5.5                  |
| `--rule`          | `#E4DDD1` | Hairlines                                  | decorative           |
| `--rule-strong`   | `#1E1A16` | Section top rule                           | 16.2                 |
| `--track`         | `#D9D1C3` | Empty part of timelines and bars           | decorative           |
| `--accent`        | `#2A3F73` | Links, active states, progress fill, focus | 9.6                  |
| `--warn-text`     | `#8F4F12` | Late, Draft, counts needing action         | 6.0                  |
| `--warn-fill`     | `#B5651D` | Dots and marks for warn                    | 4.1 (non-text)       |
| `--ok-text`       | `#2F6B4F` | Present label                              | 5.9                  |
| `--ok-fill`       | `#2F6B4F` | Present dot, bar segment                   | 5.9                  |
| `--away-text`     | `#6B6358` | Away label                                 | 5.5                  |
| `--away-fill`     | `#8A8174` | Away dot, bar segment                      | ≥ 3.0 (non-text)    |
| `--avatar-line`   | `#CFC6B6` | Avatar outline                             | decorative           |
| `--on-ink`        | `#FAF7F2` | Text on the primary button                 | 16.2 on `--ink`    |

### 3.2 Dark

Warm near-black, never pure `#000`. The accent is a lightened tint of the same ink-blue so the brand carries over.

| Token               | Hex         | Use                                        | Contrast on `--bg` |
| ------------------- | ----------- | ------------------------------------------ | -------------------- |
| `--bg`            | `#14110E` | Page and sidebar ground                    | —                   |
| `--surface-hover` | `#1C1814` | Row and nav hover                          | —                   |
| `--surface-tint`  | `#26211B` | Active nav item, avatars                   | —                   |
| `--ink`           | `#F3EEE6` | Primary text, rules-strong, primary button | 16.3                 |
| `--muted`         | `#A89F92` | Secondary text, labels                     | 7.2                  |
| `--rule`          | `#2E2822` | Hairlines                                  | decorative           |
| `--rule-strong`   | `#F3EEE6` | Section top rule                           | 16.3                 |
| `--track`         | `#3A332B` | Empty part of timelines and bars           | decorative           |
| `--accent`        | `#9DB4F0` | Links, active states, progress fill, focus | 9.2                  |
| `--warn-text`     | `#E8A55F` | Late, Draft, counts needing action         | 8.9                  |
| `--warn-fill`     | `#D98A3D` | Dots and marks for warn                    | 6.9                  |
| `--ok-text`       | `#7CCBA0` | Present label                              | 9.8                  |
| `--ok-fill`       | `#7CCBA0` | Present dot, bar segment                   | 9.8                  |
| `--away-text`     | `#A89F92` | Away label                                 | 7.2                  |
| `--away-fill`     | `#7A7166` | Away dot, bar segment                      | 3.9 (non-text)       |
| `--avatar-line`   | `#3D362D` | Avatar outline                             | decorative           |
| `--on-ink`        | `#14110E` | Text on the primary button                 | 16.3 on `--ink`    |

Other checked pairs: muted on `--surface-hover` (dark) 6.8; ink on `--surface-tint` (dark) 13.8; accent on `--surface-tint` (dark) 7.8; ink on `--surface-tint` (light) 14.2; accent on `--surface-tint` (light) 8.4; muted on `--surface-tint` (light) 4.9.

### 3.3 Dark-mode rules

- Surfaces step **lighter** as they rise (`--bg` → `--surface-hover` → `--surface-tint`). Do not use shadows.
- Do not simply invert light hex values. Lighten hues and keep chroma low.
- Reduce display serif weight from 500 to 400 (§4) so large numerals do not bloom against the dark ground.
- Primary button inverts: cream fill, near-black text.
- The 1px section rule (`--rule-strong`) becomes cream, not grey.

### 3.4 Implementation

```css
:root,
[data-theme="light"] {
  --bg:#FAF7F2; --surface-hover:#F4EFE6; --surface-tint:#EFE8DA;
  --ink:#1E1A16; --muted:#6B6358; --rule:#E4DDD1; --rule-strong:#1E1A16;
  --track:#D9D1C3; --accent:#2A3F73;
  --warn-text:#8F4F12; --warn-fill:#B5651D;
  --ok-text:#2F6B4F;   --ok-fill:#2F6B4F;
  --away-text:#6B6358; --away-fill:#8A8174;
  --avatar-line:#CFC6B6; --on-ink:#FAF7F2;
  --display-weight:500;
}
[data-theme="dark"] {
  --bg:#14110E; --surface-hover:#1C1814; --surface-tint:#26211B;
  --ink:#F3EEE6; --muted:#A89F92; --rule:#2E2822; --rule-strong:#F3EEE6;
  --track:#3A332B; --accent:#9DB4F0;
  --warn-text:#E8A55F; --warn-fill:#D98A3D;
  --ok-text:#7CCBA0;   --ok-fill:#7CCBA0;
  --away-text:#A89F92; --away-fill:#7A7166;
  --avatar-line:#3D362D; --on-ink:#14110E;
  --display-weight:400;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) { /* repeat the dark block */ }
}
```

The theme toggle sets `data-theme` on `<html>` and stores the choice. With no stored choice, follow the system setting.

---

## 4. Typography

| Role                 | Family               | Fallback              |
| -------------------- | -------------------- | --------------------- |
| Display and numerals | **Newsreader** | Georgia, serif        |
| UI and body          | **Inter**      | system-ui, sans-serif |

All numbers use `font-variant-numeric: tabular-nums`.

| Style         | Font       | Size                         | Weight               | Line height | Tracking           | Use                                            |
| ------------- | ---------- | ---------------------------- | -------------------- | ----------- | ------------------ | ---------------------------------------------- |
| Display XL    | Newsreader | `clamp(40px, 5.5vw, 72px)` | `--display-weight` | 1.05        | −0.03em           | Greeting. The name is italic at weight 400     |
| Numeral XL    | Newsreader | `clamp(56px, 8vw, 96px)`   | `--display-weight` | 0.95        | −0.04em           | Hours worked                                   |
| Numeral L     | Newsreader | 56–64px                     | `--display-weight` | 1           | −0.03em           | 80%, net pay, leave days                       |
| Numeral M     | Newsreader | 32px                         | `--display-weight` | 1.2         | −0.01em           | Remaining, next break, lunch window            |
| Section title | Newsreader | 28px                         | `--display-weight` | 1.1         | −0.01em           | Section headings                               |
| Row title     | Newsreader | 22px                         | `--display-weight` | 1.3         | −0.01em           | Activity titles                                |
| Body L        | Inter      | 18px                         | 400                  | 1.5         | 0                  | Greeting subtitle                              |
| Body          | Inter      | 16px                         | 400–500             | 1.5         | 0                  | Names, action titles                           |
| UI            | Inter      | 14px                         | 500–600             | 1.4         | 0                  | Nav, links, buttons, descriptions              |
| Caption       | Inter      | 13px                         | 400–600             | 1.4         | 0                  | Status labels, timeline labels, row detail     |
| Eyebrow       | Inter      | 11px                         | 600                  | 1.2         | +0.14em, uppercase | Section kickers, nav group labels, stat labels |

Phone: Numeral XL minimum 56px, Display XL minimum 40px. Never allow display text to break mid-number.

---

## 5. Spacing, shape, motion

**Spacing scale (px):** 4, 8, 12, 16, 24, 32, 48, 64. Use `gap` for sibling groups.

| Item                | Value                                             |
| ------------------- | ------------------------------------------------- |
| Section top padding | 28px, 24px gap inside                             |
| Row height          | ≥ 56px (activity, attendance, actions)           |
| Touch target        | ≥ 44px for every control                         |
| Nav item            | 44px tall, 12px horizontal padding, 12px icon gap |

**Shape**

| Element                                    | Radius       |
| ------------------------------------------ | ------------ |
| Sections, tables, rows                     | 0            |
| Nav item, search field background, drawers | 8px          |
| Buttons, chips                             | 999px (pill) |
| Avatars, dots, status marks                | 50%          |

**Elevation:** none. Use hairlines and spacing. The only overlay surface (mobile drawer) uses `--bg` with a `--rule` border and a 40% black scrim.

**Motion:** 120ms `ease-out` for colour and background changes. The drawer slides in over 200ms. Respect `prefers-reduced-motion` by removing the slide.

---

## 6. Iconography

- 20px, 24×24 viewBox, 1.6px stroke, round caps and joins, `currentColor`, no fills.
- Icons accompany nav items and the Clock out button only. Content sections are text and numerals.
- Icon-only buttons (bell, theme toggle, menu) need `aria-label`. Decorative icons use `aria-hidden="true"`.
- No emoji anywhere.

---

## 7. Components

### 7.1 Sidebar

- **Header:** wordmark "Dayflow" in Newsreader 26px weight 600, with "People operations" in Eyebrow style below it.
- **Groups:** Today, My workday, Company. Group labels use Eyebrow in `--muted`, 12px left padding, 8px bottom padding. 24px between groups.
- **Items:** Dashboard, Attendance (›), Time off (›), My profile, Payroll (›). A chevron means the item expands to sub-pages.
- **States**

| State   | Background          | Text      | Icon         | Notes                               |
| ------- | ------------------- | --------- | ------------ | ----------------------------------- |
| Default | transparent         | `--ink` | `--muted`  | Weight 500                          |
| Hover   | `--surface-hover` | `--ink` | `--ink`    | 120ms                               |
| Active  | `--surface-tint`  | `--ink` | `--accent` | Weight 600, `aria-current="page"` |
| Focus   | as hover            | as hover  | as hover     | 2px `--accent` ring, 3px offset   |

- **Footer:** hairline above, then avatar (40px), name (14px / 600) and role "Admin / HR Specialist" (12px / `--muted`). The block is a link to My profile.
- **Collapse:** below 1024px it becomes a drawer. The menu button in the top bar has `aria-expanded`, and focus is trapped while open.

### 7.2 Top bar

- Left: page title "Dashboard" on tablet and below. On desktop the greeting acts as the title.
- Search: bottom-border field (1px `--ink`), search icon, placeholder "Search pages, employees, actions…", `⌘K` hint in 12px. 44px tall.
- Right: theme toggle, notifications (with unread dot in `--warn-fill`), avatar.
- Optional chip "In: 09:05 AM" sits left of the bell on screens where the shift section is scrolled out of view.

### 7.3 Greeting

Eyebrow row: date, then "Admin / HR Specialist" in `--accent`. Display XL headline. Body L subtitle, max width 560px, `--muted`.

### 7.4 Today's shift

- Top rule `--rule-strong`, title left, eyebrow status right: "On the clock · in at 09:05 AM".
- Numeral XL "3h 51m" with caption "worked so far today". Primary **Clock out** button aligned to the baseline on the right.
- **Timeline:** 4px accent line for time worked on a 2px `--track` line. Filled dot at Clock in, 20px ringed dot at Now (label above: "Now 12:56 PM" in `--accent`), 2px `--warn-fill` tick for Lunch, hollow dot at Shift end. Labels below in Caption: Clock in, Lunch (in `--warn-text`), Shift end. The element has an `aria-label` that reads all four times.
- **Stat row:** three columns divided by hairlines: Remaining today (5h 04m), Next break (Lunch in 4 min), Lunch window (1:00 PM). Eyebrow label above Numeral M.
- Clock out becomes **Clock in** when off shift. After clock-out, the numeral freezes and the status reads "Shift ended".

### 7.5 Attendance pulse

- Numeral L "80%" with "on duty" caption, beside a 6px segmented bar (present, late, away) and a legend "3 present · 1 late · 1 away".
- Employee rows: 36px avatar (initials, `--surface-tint` fill, 1px `--avatar-line`), name at 16px / 500, right-aligned status with dot and label.
- Status styles: Present uses `--ok-*`, Late uses `--warn-*`, Away uses `--away-*`. Always a dot plus a word.
- Link: "View attendance →".

### 7.6 Leave balances

- Three columns: Paid leave, Sick leave, Casual leave. Eyebrow label, Numeral L days left, "/ N days" caption, 4px accent bar on `--track`.
- Bar fill = days left ÷ total. Each bar has an `aria-label`, such as "14 of 18 days".
- Link: "Request time off →". It is the single primary text action in this section.

### 7.7 Needs attention (action queue)

- Section title with eyebrow count "3 open" in `--warn-text`.
- Numbered rows (1, 2, 3 in Newsreader 28px, `--warn-text`), title at 16px / 600, detail at 13px / `--muted`, trailing arrow in `--accent`. Whole row is a link, hover `--surface-hover`.
- Items: Approve leave (1 request waiting), Review people directory (1 away · 5 profiles), Review payroll (1 draft payslip waiting).

### 7.8 Payroll

- Eyebrow "August 2026", title "Payroll", Eyebrow "Net salary run", Numeral L "$50,016".
- Ledger rows: Paid 2, Processed 2, Draft · needs review 1. The draft row uses `--warn-text`. Numerals in Newsreader 24px.
- Link: "Open payroll →".

### 7.9 Recent activity

- Full-width section. Each row: date (13px / 600 / `--muted`, 96px wide), title (Row title), detail (14px / `--muted`). Hairline between rows, hover `--surface-hover`.
- Rows: Your shift is in progress, August payslip processed, Leave request needs review, Leave request approved.
- Header link: "View all records →".

### 7.10 Buttons and links

| Type      | Style                                                         | Use                               |
| --------- | ------------------------------------------------------------- | --------------------------------- |
| Primary   | Pill, 52px tall, `--ink` fill, `--on-ink` text, 600       | One per view: Clock out           |
| Secondary | Pill, 44px tall, 1px `--ink` outline, `--ink` text        | Dialog and form secondary actions |
| Text link | 14px / 600 / `--accent`, trailing arrow, underline on hover | Section actions                   |

Only one primary button is visible at a time.

### 7.11 Status marks

| Status   | Dot             | Text            | Where      |
| -------- | --------------- | --------------- | ---------- |
| Present  | `--ok-fill`   | `--ok-text`   | Attendance |
| Late     | `--warn-fill` | `--warn-text` | Attendance |
| Away     | `--away-fill` | `--away-text` | Attendance |
| Draft    | `--warn-fill` | `--warn-text` | Payroll    |
| Approved | `--ok-fill`   | `--ok-text`   | Activity   |

---

## 8. Accessibility

- Body text ≥ 4.5:1 and large text ≥ 3:1 in both themes (§3). Non-text marks ≥ 3:1. Tracks and hairlines are decorative because the filled mark and the label carry the information.
- Real elements only: `<nav>`, `<a href>`, `<button>`, `<input>` with a label. No `role` or click handlers on `div` or `span`.
- Focus ring: 2px `--accent`, 3px offset, always visible.
- Sidebar and top nav are landmarks with distinct `aria-label`s. The current page uses `aria-current="page"`.
- Charts and timelines expose a text equivalent in `aria-label`.
- Respect `prefers-reduced-motion` and `prefers-color-scheme`.

---

## 9. Do and don't

| Do                                      | Don't                                    |
| --------------------------------------- | ---------------------------------------- |
| Separate with hairlines and spacing     | Add cards, shadows or tinted panels      |
| Show status as dot plus word            | Rely on green/amber alone                |
| Keep one primary button in view         | Put several filled buttons on the screen |
| Lighten the accent in dark mode         | Reuse the light accent on dark           |
| Use serif only for display and numerals | Set body copy or UI labels in serif      |
| Keep copy short and specific            | Add filler stats or decorative charts    |

---

## 10. Known deltas from the Minimal Editorial frame

The canvas frame uses a top navigation bar. This spec replaces it with the sidebar. Other intentional changes:

1. Content width is 1080px (the frame used 1180px) because the sidebar takes 264px.
2. Display XL maximum is 72px (the frame used 84px) and Numeral XL maximum is 96px (the frame used 112px).
3. `--away-fill` is `#8A8174` (the frame used `#9A9183`, which measured 2.9:1) so it clears 3:1.
4. The theme toggle is added to the top bar.
5. The frame's Lunch window stat is kept so all of the original information is present.
