# Classly Design System

This document outlines the design tokens, principles, and UI components extracted from the Stitch `classly` project. It serves as our single source of truth for styling the application to maintain visual consistency.

## Brand & Style Principles

- **Corporate / Modern Aesthetic:** A clean, professional interface tailored for education. It aims to reduce cognitive load for teachers by looking like a native desktop app or high-end SaaS dashboard.
- **Functional Minimalism:** Whitespace is used intentionally to group information and provide breathing room.
- **Sober Professionalism:** Avoids overly childish UI elements, signaling competence and reliability.
- **Tonal Depth:** Low-contrast outlines and light background shade tiering rather than heavy drop shadows.

---

## Design Tokens

### Colors

Our color system is semantic and should be mapped to CSS custom variables or Tailwind classes.

| Token Name | Value | Purpose |
|---|---|---|
| `primary` | `#378add` | Primary interactive elements, links, active state fills |
| `primary-hover` | `#005ea4` | Darker blue hover state |
| `secondary` | `#1d9e75` | Success indicators, checkmarks, positive attendance |
| `tertiary` | `#ffb100` | Warning, late flags, alerts |
| `danger` | `#EF4444` / `#ba1a1a` | Destructive actions, delete triggers, critical alerts |
| `background` | `#fcf9f8` | Global application canvas background |
| `surface-1` (off-white) | `#F9FAFB` | Primary content panels/layout backdrop |
| `surface-2` (pure white) | `#FFFFFF` | Cards, modals, dynamic input panels |
| `surface-dim` | `#dcd9d9` | Disabled states or low-priority background slots |
| `border-light` | `#E5E7EB` | Main thin outlines (0.5px to 1px) |
| `text-primary` | `#1A1A1A` | Main page titles, body headings |
| `text-secondary` | `#6B7280` | Subtitles, labels, secondary metadata |
| `text-on-light-primary` | `#0C447C` | Contrast blue text for active sidebar elements |

### Typography

We use **Manrope** as the primary font family. 
- **Font Weights:** **Regular (400)** for standard text, **Medium (500)** for headings and emphasis. Bold weights are strictly avoided to preserve a clean UI.
- **Casing:** Sentence case for all UI labels, titles, and buttons (avoid All-Caps).

| Token | Size | Weight | Line Height | CSS Mapping |
|---|---|---|---|---|
| `headline-lg` | 22px | 500 (Medium) | 32px | Page titles |
| `headline-md` | 18px | 500 (Medium) | 28px | Section headers |
| `headline-sm` | 16px | 500 (Medium) | 24px | Card titles, modal headers |
| `body-lg` | 16px | 400 (Regular) | 1.6 (26px) | Descriptive copy |
| `body-md` | 14px | 400 (Regular) | 1.6 (22px) | Standard paragraph, table content |
| `label-md` | 13px | 400 (Regular) | 16px | Form labels, helper text |
| `label-sm` | 12px | 400 (Regular) | 16px | Metadata, chip text, badges |

### Shapes & Roundness

Containers, cards, and input fields use custom radii to soften the UI:

| Token | Radius | Application |
|---|---|---|
| `rounded-sm` | `0.25rem` (4px) | Badges, tiny tags |
| `rounded-default` | `0.5rem` (8px) | Form inputs, buttons |
| `rounded-md` | `0.75rem` (12px) | Standard metric/data cards |
| `rounded-lg` | `1rem` (16px) | Modals, larger wrappers |
| `rounded-xl` | `1.5rem` (24px) | Hero components / large containers |
| `rounded-full` | `9999px` | Circular badges, avatar frames |

### Layout & Spacing

Our spacing scale is built around an **8px base unit**:

| Token | Value | Application |
|---|---|---|
| `spacing-xs` | 4px | Inline icon gaps, item details |
| `spacing-sm` | 8px | Button/label padding, chip gaps |
| `spacing-md` | 16px | Grid gap, card content padding |
| `spacing-lg` | 24px | Page gutters, side margin |
| `spacing-xl` | 32px | Section separators |
| `sidebar-width` | 200px | Fixed navigation sidebar width |

---

## Component Specifications

### 1. Buttons
- **Primary Button:** Background color `#378add`, text color `#ffffff`, font-weight 500. Standard `rounded-default` corner radius.
- **Secondary / Ghost Button:** Transparent background, outline color `#E5E7EB`, text color `#6B7280`. Subtle hover state with a very light background gray.
- **Icons in Buttons:** Always pair icons with text labels (no raw icon-only buttons unless globally recognized like close '×').

### 2. Cards
- **Data Card:** Radius `12px` (`rounded-md`), background `#FFFFFF`, outline border `1px solid #E5E7EB`. Internal padding of `16px` to `20px`.
- **Metric Card:** Used on the dashboard. A clean layout containing a small, muted `label-sm` title on top, and a large 24px `headline-lg` numeric value below. No icons.

### 3. Sidebar Navigation
- **Sidebar Container:** Width `200px`, background `#fcf9f8`, right border `1px solid #E5E7EB`.
- **Active Navigation Item:** Light blue background fill (`#d2e4ff` or light primary tint), text color `#0C447C` (`text-on-light-primary`), and a `500` weight. Softly rounded active background.
- **Inactive Navigation Item:** Text color `#6B7280` (`text-secondary`), 400 weight. Subtle primary hover tint background.

### 4. Form Inputs
- **Standard Field:** White background `#FFFFFF`, outline border `1px solid #E5E7EB` (focus state transitions to primary blue stroke), `8px` (`rounded-default`) radius.
- **Labels:** Positioned *above* the input using `label-md` and `#1A1A1A`.
- **Chips / Segmented Controls:** Day selector chip patterns. Inactive chips use a light background; active chips use primary blue fill with white text.

### 5. Modals
- Fixed modal overlay utilizing a dark scrim opacity.
- Modal card sits centered with a `16px` (`rounded-lg`) corner radius, `#FFFFFF` background, and close `×` button in the top right.
- Compact header with the modal title in `headline-sm`.
