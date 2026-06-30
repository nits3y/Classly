# Classly Design System & Screen Specifications

This document outlines the complete design system tokens, principles, and specific screen/component layouts extracted from the Stitch `classly` project. It serves as our single source of truth for styling the application to maintain visual consistency.

---

## Part 1: Design Tokens

### Colors
Our color system is semantic and mapped to custom CSS utility variables. Color is used strictly to convey hierarchy, status, and interactivity.

| Token Name | Value | Purpose |
|---|---|---|
| `primary` | `#005ea4` | Primary interactive elements, links, active state fills |
| `primary-hover` | `#004880` | Darker blue hover state |
| `primary-fixed` | `#d2e4ff` | Background tint for active elements / navigation |
| `on-light-primary`| `#0C447C` | High-contrast text on top of `primary-fixed` backgrounds |
| `secondary` | `#006c4e` | Success states, checked attendance |
| `secondary-container`| `#83f5c6`| Background tint for secondary/success actions |
| `tertiary` | `#7c5400` | Warning, late flags, alerts |
| `tertiary-fixed` | `#ffdeae` | Background tint for warning/late flags |
| `danger` / `error` | `#EF4444` / `#ba1a1a` | Destructive actions, delete triggers, critical alerts |
| `error-container` | `#ffdad6` | Background tint for danger/error states |
| `background` | `#fcf9f8` | Global application canvas background |
| `surface-1` (off-white) | `#F9FAFB` | Sidebar layout backdrop |
| `surface-2` (pure white) | `#FFFFFF` | Cards, modals, dynamic input panels |
| `surface-dim` | `#dcd9d9` | Disabled states or low-priority background slots |
| `border-light` | `#E5E7EB` | Main thin outlines (0.5px to 1px) |
| `text-primary` | `#1A1A1A` | Main page titles, body headings |
| `text-secondary` | `#6B7280` | Subtitles, labels, secondary metadata |
| `surface-container-low` | `#f6f3f2` | Hover backgrounds for secondary components |
| `surface-container-lowest`| `#ffffff` | Hover backgrounds for table rows |

### Typography
We use **Manrope** as the primary font family. 
- **Font Weights:** **Regular (400)** for standard text, **Medium (500)** or **Semibold (600)** for headings and emphasis. Bold/Extrabold weights are strictly avoided in main content text to preserve a clean SaaS layout.
- **Casing:** Sentence case for all UI labels, titles, and buttons (avoid All-Caps).

| Token | Size | Weight | Line Height | CSS Casing |
|---|---|---|---|---|
| `headline-lg` | 22px | 500 (Medium) | 32px | Sentence Case (Page Titles) |
| `headline-md` | 18px | 500 (Medium) | 28px | Sentence Case (Section Headers) |
| `headline-sm` | 16px | 500 (Medium) | 24px | Sentence Case (Card/Modal Headers) |
| `body-lg` | 16px | 400 (Regular) | 1.6 (26px) | Descriptive copy |
| `body-md` | 14px | 400 (Regular) | 1.6 (22px) | Standard paragraph, table content |
| `label-md` | 13px | 400 (Regular) | 16px | Form labels, helper text |
| `label-sm` | 12px | 400 (Regular) | 16px | Metadata, chip text, badges |

### Shapes & Roundness
Containers, cards, and input fields use custom radii to soften the UI:

| Token | Radius | Application |
|---|---|---|
| `rounded-sm` | `0.25rem` (4px) | Badges, tiny tags, day badges |
| `rounded-default` | `0.5rem` (8px) | Form inputs, buttons, student cards |
| `rounded-md` | `0.75rem` (12px) | Standard metric/data cards, modal containers |
| `rounded-lg` | `1rem` (16px) | Modals, larger wrappers |
| `rounded-xl` | `1.5rem` (24px) | Hero components / large containers |
| `rounded-full` | `9999px` | Circular badges, avatar frames, pill buttons |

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
| `gutter` | 16px | Grid elements gap |

---

## Part 2: Screen & Component Specifications

Every screen designed in the Stitch `classly` project exists and has been fully extracted. Below are the precise component designs, layout metrics, icons, and contextual color applications.

### 1. Sidebar Navigation (Persistent Left Nav)
*   **Container:** Width `200px`, fixed height `100%`, background `#F9FAFB` (`surface-1`), right border `1.5px solid #E5E7EB` (`border-light`). Internal padding is `16px` (`md`), item gap is `8px` (`sm`).
*   **Brand Section:** Top margin of `24px` (`lg`) or `32px` (`xl`), internal padding `4px` (`xs`). Features `EduManager` brand title in `headline-md` (Semibold, `#005ea4` primary blue) and subtitle `Professional Suite` in `label-sm` (`#6B7280` text-secondary).
*   **Active Navigation Link:**
    *   **Background:** `#d2e4ff` (`primary-fixed`) at `60%` opacity or full.
    *   **Text/Icon:** `#0C447C` (`text-on-light-primary`), Font weight `500` or `700` (bold).
    *   **Border Radius:** `8px` (`rounded-default`).
*   **Inactive Navigation Link:**
    *   **Text/Icon:** `#006c4e` (`secondary` green) or `#6B7280` (`text-secondary`), weight `400` (regular).
    *   **Hover State:** Transitions to background color `#f6f3f2` (`surface-container-low`) over 150ms.
    *   **Border Radius:** `8px` (`rounded-default`).
*   **Profile Footer:** Fixed at bottom of sidebar. Thin border-top in `border-light`. Features user portrait avatar (32px, `rounded-full`) and Dr./Prof. details (Bold `label-md` name, regular `label-sm` title).
*   **Icons Used:** `dashboard`, `calendar_today`, `group`, `grade`, `assessment`.

### 2. Dashboard Page
*   **Top App Bar Header:** Height `64px` (`16`), fixed at top, background `#FFFFFF` (`surface-2`), bottom border `1px solid #E5E7EB`. Contains screen title `Dashboard` in `headline-lg` (`#005ea4` primary blue) and buttons ("Add Entry" in primary blue, notifications in ghost style).
*   **Metric Cards Grid:** `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16` (`gutter`).
    *   **Card Design:** Background `#FFFFFF`, border `0.5px solid #E5E7EB`, padding `16px` (`md`), border radius `12px` (`rounded-md`).
    *   **Typography:** Label on top (`label-sm`, `#6B7280` text-secondary, bottom margin `4px`), big number below (`24px`, bold `headline-lg`, `#1A1A1A` text-primary).
    *   **Stateful Colors:** The *Attendance Rate* stat card number is styled in `#006c4e` (success secondary) instead of `#1A1A1A`.
*   **Bento Grid Layout:** Outer layout splits screen below stats into `grid grid-cols-1 lg:grid-cols-3 gap-16`.
    *   **Left Column (Today's Schedule):** Takes `lg:col-span-2`. Contains schedule card section with:
        *   **Schedule List Container:** Background `#FFFFFF`, border `0.5px solid #E5E7EB`, border radius `12px`.
        *   **List Item:** Padding `16px` (`md`), flex layout. Hover transition `bg-surface-1` (`#F9FAFB`). Divider `1px solid #E5E7EB`.
        *   **Subject Icon Box:** `w-12 h-12 rounded-lg bg-primary-fixed text-on-light-primary` containing a subject-specific symbol (`science`, `calculate`, `menu_book`).
        *   **Item Metadata:** Subject name in `body-md` (bold), section/grade details in `label-md` (`text-secondary`), time in `body-md` (medium), and location with `location_on` icon.
    *   **Asymmetric Bento Cards:** Below the list, two bento cards sit side-by-side:
        *   *Grading Queue Card:* Has an outline, features list of assignments with unchecked checkboxes, and an "Urgent" pill badge (`bg-error-container text-on-error-container`).
        *   *Certifications Card:* Flex centered layout, features a large blue `verified_user` icon (32px), title, and description.
    *   **Right Column (Highlights & Trend Charts):**
        *   *News Visual Card:* Height `12rem` (`48`), background image placeholder, relative positioning, bottom overlay gradient (`from-black/60 to-transparent`), white text headers.
        *   *Attendance Trend Chart Card:* Background `#FFFFFF`, padding `16px`, contains a faux bar chart (5 vertical columns with heights 60%, 75%, 90%, 85%, 95% using `bg-primary-fixed` and current day in `bg-primary` blue).
        *   *Recent Alerts Log Card:* Contains rows with circular dot status markers (red `bg-error` for "Missing Attendance", green `bg-secondary` for "System Maintenance").

### 3. Schedule Page
*   **Filter Bar Controls:** Located at top of page body.
    *   **Day Filters:** Row of rounded pill buttons. Active pill uses primary blue background (`bg-primary text-on-primary rounded-full px-4 py-2`). Inactive pills use outline style (`bg-surface-2 border border-border-light text-text-secondary rounded-full`).
    *   **Term Indicator:** Muted text on right showing `Academic Term: Spring 2024` with a `filter_list` icon.
*   **Schedule Grid Layout:** `grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-16`.
*   **Schedule Cards:**
    *   **Styling:** Background `#FFFFFF`, border `0.5px solid #E5E7EB`, border radius `12px`, padding `16px`, flex column layout.
    *   **State Accents:** Cards can have a left accent border `border-l-4 border-l-secondary` (completed/teal) or `border-l-4 border-l-primary` (active/blue).
    *   **Card Header:** Day code badge (`MWF` in `bg-primary-fixed text-text-on-light-primary px-2 py-1 rounded-sm font-bold text-xs`, or `TTH` in secondary green theme, or `FRI` in tertiary amber theme) and a `more_vert` options button.
    *   **Card Body:** Subject title in `headline-sm` (`#1A1A1A`), subject code/EDP code below in `label-sm` (`#6B7280`).
    *   **Card Footer:** Border-top `1px solid #E5E7EB`, padding-top `16px`, grid layout showing `schedule` (time range) and `location_on` (classroom) icons and text.
    *   **Hover Interaction:** Transitions border color to `#005ea4` (primary blue) and background to `#F9FAFB` (`surface-1`) over 200ms.
*   **"+ Add New Schedule" Button Card:**
    *   **Styling:** Flex column, centered layout, border `2px dashed #E5E7EB`, border radius `12px`, padding `16px`.
    *   **Icons/Labels:** Features a large `add_circle` icon (32px) and text label `Add New Schedule` in `font-label-md`.
    *   **Hover Interaction:** Dashed border transitions to primary blue and text/icon color shifts to primary blue.

### 4. Add Schedule Modal
*   **Overlay Scrim:** `fixed inset-0 bg-inverse-surface/40 backdrop-blur-sm z-[100]`. Entrance animation uses `modalEntrance` scale-up and fade-in over 200ms.
*   **Modal Wrapper:** Background `#FFFFFF`, max-width `500px` (`max-w-[500px]` or `max-w-lg`), border radius `12px` (`rounded-xl`), border `1px solid #E5E7EB`, shadow `shadow-xl`, overflow hidden.
*   **Modal Header:** Padding `24px` (`p-lg`), border-bottom `1px solid #E5E7EB`, title `Add New Schedule` in `headline-md` (`font-bold text-text-primary`), and close icon in `text-secondary hover:text-text-primary`.
*   **Modal Form Fields:** Vertical stack with `24px` padding (`p-lg`) and `24px` spacing between fields (`space-y-lg`).
    *   **Field Labels:** Placed *above* input, styled as `block text-label-sm font-bold text-text-secondary uppercase tracking-wider`.
    *   **Input Fields:** `w-full border-border-light rounded-lg focus:ring-primary focus:border-primary text-body-md p-sm`.
    *   **Grid layout:** Subject Code & EDP Code, and Start Time & End Time are grouped side-by-side in `grid grid-cols-2 gap-16`.
    *   **Day Selection Chips:** Formatted as pill buttons:
        *   *Active state:* `bg-primary-fixed text-on-primary-fixed-variant rounded-full text-label-sm font-bold border border-primary-fixed hover:bg-primary-fixed-dim`.
        *   *Inactive state:* `bg-surface-container border border-border-light text-text-secondary rounded-full text-label-sm font-bold hover:bg-surface-container-high`.
        *   *Single-day alternative toggles:* Standard square buttons (`w-10 h-10 rounded border border-border-light hover:border-primary text-label-sm`) for M, T, W, T, F.
*   **Modal Footer:** Padding `24px` (`p-lg`), border-top `1px solid #E5E7EB` (`border-light`), flex container justified to right with a `16px` (`md`) gap.
    *   *Cancel button:* Outline style (`px-lg py-sm border border-border-light text-text-secondary rounded-lg font-label-md font-bold hover:bg-surface-container-low`).
    *   *Save button:* Primary blue background, white text (`bg-primary text-on-primary px-lg py-sm rounded-lg font-label-md font-bold shadow-sm hover:opacity-90 active:scale-95`).

### 5. Schedule Detail Modal
*   **Overlay Scrim:** Same as Add Schedule modal.
*   **Modal Wrapper:** Background `#FFFFFF`, max-width `400px`, border radius `12px`, border `1px solid #E5E7EB`, shadow `shadow-xl`.
*   **Modal Header:** Padding `24px`, relative layout. Contains subject title in `headline-md` (bold), subtitle details (Subject code, EDP code, time, days, room) in `label-sm` (`#6B7280` text-secondary), and close icon.
*   **Action Button Grid:** `grid grid-cols-2 gap-16` (`gap-md`), padding `24px`.
    *   **Action Buttons:** Flex column, centered layout, padding `16px` (`p-md`), border `1px solid #E5E7EB`, border radius `8px` (`rounded-lg`).
    *   **Icons & Text:** Icon (size `24px`) and text label (`text-label-md font-medium`) are both styled in primary blue (`text-primary`). Hover state transitions to background `#f6f3f2` (`surface-container-low`).
    *   **Grid Actions:**
        1.  *Attendance:* `check_circle` icon.
        2.  *Record Score:* `edit_note` icon.
        3.  *Add Student:* `person_add` icon.
        4.  *Manage Class:* `settings` icon.
*   **Secondary Action Row:** Full-width button below grid. Outline styling (`w-full flex items-center justify-center gap-sm p-md border border-border-light rounded-lg text-primary hover:bg-surface-container-low`), features `history` icon and label `Attendance list`.

### 6. Add Student Modal
*   **Overlay Scrim:** Same as other modals.
*   **Modal Wrapper:** Background `#FFFFFF`, max-width `4xl` (`960px`), max-height `90vh`, flex column layout to support scrollable content.
*   **Modal Header:** Padding `24px`, border-bottom `1px solid #E5E7EB`, title `Add students` in `headline-md` (bold) and close icon.
*   **Modal Body:** Padding `24px`, flex-1, overflow-y-auto, spacing between sections is `16px` (`md`).
    *   **Spreadsheet Paste Textarea:** Label `Paste student data from spreadsheet` (`text-label-md font-bold`, bottom margin `4px`), textarea `w-full h-32 p-md border border-border-light rounded-lg text-body-md font-mono focus:ring-primary focus:border-primary` with placeholder `Paste tab-delimited data here...`.
    *   **Column Reference Bar:** Background `#F9FAFB` (`surface-1`), padding `8px` (`sm`), border radius `4px` (`rounded-sm`), border `1px solid #E5E7EB`. Shows reference text columns separated by vertical bars: `ID number | Full name | Course | Year level | Contact no. | Email` (column text is regular `label-sm` text-secondary, dividers have 40% opacity).
    *   **Preview Table:** Outer border `1px solid #E5E7EB` with `rounded-lg` wrapper. Sits inside an `overflow-x-auto max-h-64` container.
        *   *Table Header:* Background `#F9FAFB`, border-bottom `1px solid #E5E7EB`. Th elements have padding `8px` (`p-sm`), styled in `text-label-sm font-bold text-text-secondary`.
        *   *Table Rows:* Hover transition `#f6f3f2` (`hover:bg-surface-container-low`), border-bottom `1px solid #E5E7EB`, cell text in `text-body-md`. Name and Email values are highlighted in primary blue color (`#378ADD` override).
*   **Modal Footer:** Padding `24px`, background `#F9FAFB` (`surface-1`), border-top `1px solid #E5E7EB`, flex container justified to right with a `16px` gap.
    *   *Cancel button:* Outline style.
    *   *Add students button:* Filled with success secondary green `#1D9E75` background, white text, bold, `label-md`.

### 7. Attendance Page
*   **Top App Bar Header:** Height `64px`, background `#FFFFFF`, bottom border `1px solid #E5E7EB`.
    *   **Left Section (Session Context):** Shows subject metadata on top (`label-sm`, `#6B7280` text-secondary) and dynamic session title below `Current Session` (`headline-sm`, bold) with a downward `expand_more` caret.
    *   **Center Section (Status Badges):** Features present counter badge (background `primary/10`, text `#005ea4` bold `label-md` showing `0/30 Present`), current date text (`label-md`, text-secondary), and a "History" button with `history` icon.
    *   **Right Section (Controls):** Contains a "Copy Attendance" button (`content_copy` icon, text-secondary), a fullscreen toggle button (`fullscreen` icon), and an "Attendance log" button (which opens the chronological modal).
*   **Maximize Mode Layout:** Clicking the fullscreen icon adds the `.is-maximized` class to the body. This transitions the sidebar width to `0` and translates it off-screen (`transform: translateX(-100%)`) over 300ms, stretching the main content grid to fill 100% of the screen.
*   **Student Grid Container (Zero-Scroll):** Fits exactly 100% height and width. Main content has `overflow-hidden` so that students can be marked without scrolling.
*   **Responsive Student Grid:** `#student-grid` uses CSS Grid: `display: grid; gap: 8px; padding: 16px; height: 100%; width: 100%; align-content: stretch`. A `ResizeObserver` script dynamically recalculates columns and rows (e.g. 6 cols x 5 rows for landscape, or 5 cols x 6 rows for portrait) and sets CSS variables `--grid-cols` and `--grid-rows`.
*   **Student Card Boxes:**
    *   **Styling:** Height scales to match grid cell size. `.student-card` has border radius `8px` (`rounded-lg`), flex column layout, centered text, padding `8px`. Font size is calculated dynamically: `style="font-size: ${headlineSize}px"` (between 12px and 18px based on card height). Text is styled uppercase, bold, and uses ellipsis truncation (`truncate max-w-[95%]`).
    *   **Stateful Styles (Unmarked / Present / Absent cycle):**
        *   *Unmarked (Initial):* Background `#FFFFFF`, border `1.5px solid #9FE1CB` (light brand-teal), text color `#1A1A1A`.
        *   *Present (First Click):* Background `#1D9E75` (brand-green), border `1.5px solid #1D9E75`, text color `#FFFFFF`.
        *   *Absent (Second Click):* Background `#FFFFFF`, border `1.5px solid #D64545` (brand-red), text color `#D64545`.
*   **Bottom Action Footer:** Height `64px` (`h-16`), background `#FFFFFF` (`surface-2`), border-top `1px solid #E5E7EB`.
    *   *Left Status Indicator:* Small circular green badge (`bg-brand-green`) paired with attendance status text.
    *   *Right Action Buttons:* "Reset Attendance" (outline style) and "Save Attendance" (primary blue filled style).
*   **Chronological Activity Log Modal:** Opened by clicking "Attendance log". It features a table with a chronological log of changes: `#`, `STUDENT NAME` (bold), `STATUS` (present/absent badges), and `ELAPSED` (time elapsed since session start).

### 8. Attendance List Page (Matrix/Grid View)
*   **Header Card Section:** Background `#FFFFFF` (`surface-2`), border radius `12px`, border `1px solid #E5E7EB`, padding `24px`. Contains class details and a segmented date filter box (`flex bg-surface-container-low p-xs rounded-lg border border-border-light`). Inside, active ranges are styled in `#005ea4` with a white background card (`bg-white text-primary shadow-sm rounded-md font-bold`).
*   **Scrollable Matrix Container:** Table has `overflow-auto` and horizontal scrolling support. Right-clicking and dragging allows the user to slide the table left or right.
*   **Matrix Table:**
    *   **Headers:** Sticky headers (`sticky top-0 z-20 bg-surface-2`) and sticky student name column (`sticky-col`). Date header displays `MM-DD-YY` in `label-sm text-secondary`.
    *   **Column Copy Button:** Located under each date header. Styled as a pill button: `bg-secondary-container text-on-secondary-container px-2 py-0.5 rounded-full text-[10px] font-bold hover:brightness-95 transition-all`.
    *   **Sticky Student Name Column:** `position: sticky; left: 0; z-index: 10; background-color: white; border-right: 2px solid #E5E7EB`. Has a drop shadow (`box-shadow: 2px 0 4px -2px rgba(0,0,0,0.1)`) to indicate depth. Group hover effects update row cells to `#ffffff` (`surface-container-lowest`) and sticky column cell to `#f6f3f2` (`surface-container-low`).
    *   **Matrix Score Cells:**
        *   *Present:* Represented by `"1"`, styled as `#005ea4` (`text-primary font-medium`).
        *   *Absent:* Represented by `"A"`, highlighted as `#ba1a1a` bold text inside an error container (`text-error font-extrabold bg-error-container/30 px-2 py-1 rounded`).
        *   *No Record:* Represented by `"–"`, styled in `#717783` outline gray.
        *   *Future Dates:* Blank cells with a `#f6f3f2` background.
*   **Table Legend Footer:** Height `48px` (`h-12`), background `#F9FAFB` (`surface-1`), border-top `1px solid #E5E7EB`. Contains colored status dots indicating cell meanings and a summary label on the right.

### 9. Record Score Page
*   **Top Header Controls:**
    *   **Term Dropdown Selector:** Located in subtitle header. Styled clean and borderless: `bg-transparent border-none p-0 pr-6 text-label-md font-label-md text-primary cursor-pointer focus:ring-0 appearance-none`. It has a dropdown caret icon (`expand_more`) absolute-positioned on the right.
    *   **Roster Search Input:** Input with magnifying glass icon `search` (`relative flex items-center` with icon on left and search field input `w-64 bg-surface-1 rounded-lg border border-border-light text-body-md pl-10 pr-4 py-2`).
    *   **Add Column Button:** Green filled button `bg-secondary hover:bg-on-secondary-container text-white px-md py-2 rounded-lg font-label-md text-label-md flex items-center gap-xs`. Contains `add` icon.
*   **Activity Tabs Bar:** Horizontal bar of activity options (`px-lg py-sm bg-surface-2 flex items-center gap-md border-b border-border-light shrink-0`).
    *   *Active Tab:* Bottom accent border in secondary green (`flex items-center gap-xs px-md py-2 border-b-2 border-secondary text-secondary font-bold text-label-md`), features symbols (`quiz`, `assignment`, `edit_document`, `record_voice_over`, `school`).
    *   *Inactive Tab:* Muted hoverable pill links.
*   **Score Sheet Table:**
    *   **Layout:** Sits inside an `overflow-auto custom-scrollbar bg-surface-1` container. Table layout is `table-fixed`.
    *   **Headers:** Sticky headers (`bg-surface-2 h-32 border-b border-border-light`). Student column is frozen/sticky (`.frozen-column` left-aligned, width `240px`, right border `2px solid #E5E7EB`).
    *   **Activity Columns:** Width `224px` (`w-56`), padding `8px 16px`, right border `border-border-light`. Contains:
        *   *Copy Column Button:* Absolute top-right positioned, invisible by default, transitions to visible on hover (`group-hover:opacity-100`) with `content_copy` icon.
        *   *Activity Name Badge:* Small pill (`bg-secondary-container text-on-secondary-container text-[10px] px-2 py-0.5 rounded-full font-bold`).
        *   *Title & Subtitle:* Title in bold `body-md`, description in truncated `label-sm` (italicized "Add description..." if empty).
        *   *Max Score Input:* Input field with label "Max:" (`text-label-sm text-secondary`) and number input (`w-12 h-6 border border-border-light rounded px-1`).
    *   **Add Activity Header:** Located at end of column headers. Features an outline button (`w-24 px-md py-sm flex flex-col items-center justify-center text-secondary hover:text-primary`) with `add_circle` icon and `Add` label.
    *   **Table Cells:**
        *   *Row Heights:* `48px` (`h-12`). Hover transition `#f6f3f2` (`hover:bg-surface-container-low`).
        *   *Student Name Cell:* Frozen column cell, styled in bold primary blue text (`font-bold text-body-md text-primary`).
        *   *Score Cell Input:* White background cell (`bg-surface-2 group-hover:bg-transparent`), padding `0px 16px`, right border `border-border-light`. Features a borderless text input: `w-full bg-transparent border-none text-center font-body-md focus:ring-1 focus:ring-secondary rounded` showing values like `18 / 20` or highlighted in red `#ba1a1a` for failing/absent scores.
*   **Score Sheet Footer:** Height `64px`, background `#FFFFFF` (`surface-2`), border-top `1px solid #E5E7EB`. Contains student count indicator and action buttons ("Cancel" and "Save scores").

### 10. Manage Class Page
*   **Header Section:** Features a back navigation button "Back to Schedule" (`arrow_back` icon) and a "Total Enrolled" card (`bg-surface-2 border border-border-light rounded-xl p-md flex items-center gap-md` with `group` icon inside `bg-primary-fixed w-10 h-10 rounded-lg flex items-center justify-center text-primary`).
*   **Table Controls Bar:** Padding `16px`, border-bottom `1px solid #E5E7EB`, background `#ffffff`. Contains a large search input (`w-72` with search icon) and button tools ("Filter" and "Export CSV").
*   **Student Roster Table:**
    *   **Headers:** Background `#f6f3f2` (`surface-container-low`), border-bottom `1px solid #E5E7EB`. Column headers are `px-md py-md text-left font-label-md text-text-secondary uppercase tracking-wider`.
    *   **Rows:** Hover transition `#ffffff` (`hover:bg-surface-container-lowest`). Cell padding is `16px` (`py-md`).
    *   **Student ID Column:** Bold text highlighted in primary blue (`font-bold text-body-md text-primary`).
    *   **Student Name Column:** Features an avatar badge (32px, `w-8 h-8 rounded-full bg-primary-fixed text-on-light-primary flex items-center justify-center font-bold text-[10px]` containing initials, e.g. `AA` for Alex Adams) and student name in `text-body-md font-medium`.
    *   **Year Level Column:** Styled inside a gray chip badge (`bg-surface-container px-2 py-1 rounded text-[11px] font-bold text-text-secondary` showing `Year 3`).
    *   **Actions Column:** Contains a row of buttons justified to the right:
        *   *Transfer Student:* Icon `swap_horiz` (styled `#6B7280` text-secondary, hover state transitions to primary blue and `bg-primary/10`).
        *   *Remove Student:* Icon `delete` (styled `#EF4444` danger red, hover state transitions to `bg-danger/10`).
*   **Pagination Footer:** Height `56px` (`p-md`), background `#f6f3f2` (`surface-container-low`), border-t `1px solid #E5E7EB`, flex container.
    *   *Left Display:* Shows roster count status.
    *   *Right Controls:* Prev/Next buttons (outline style with `chevron_left` / `chevron_right`) and numeric page numbers:
        *   *Active page button:* `w-8 h-8 rounded-lg bg-primary text-on-primary font-bold text-label-md`.
        *   *Inactive page button:* `w-8 h-8 rounded-lg hover:bg-surface-container transition-colors text-label-md`.
*   **Global Actions Footer:** Sits below table. Outlines "Cancel Changes" and "Save Updates" buttons.
*   **Transfer Student Modal Dialog:** Scrim overlay background `#000000` with 40% opacity. Features dialog containing a section dropdown list (`Advanced Physics - Section B`, `Quantum Mechanics`, `Thermodynamics`) and "Confirm Transfer" action button.
