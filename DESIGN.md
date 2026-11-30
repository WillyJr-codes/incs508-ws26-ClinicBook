---
name: ClinicBook
description: A soft university timetable in chalk pastels, for booking and managing University Health Center appointments.
colors:
  ground: "#EAEDEC"
  rail: "#D9E1DD"
  raise: "#E8EDEA"
  soft: "#F2F4F4"
  ink: "#222A29"
  muted-ink: "#55605F"
  eucalyptus: "#4E605C"
  eucalyptus-deep: "#3F504C"
  eucalyptus-tint: "#DFE8E5"
  claret: "#8A3048"
  claret-tint: "#F6E4E9"
  claret-edge: "#E4BFC9"
  hairline: "#E3E8E7"
  edge: "#CCD5D2"
  tile-sage: "#D5E0DA"
  tile-lilac: "#DDDFE8"
  tile-slate: "#D7E0E6"
  surface: "#FFFFFF"
typography:
  headline:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.45
  figure:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "34px"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.45
    fontFeature: "tnum"
  label:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.45
  caption:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.45
rounded:
  sm: "8px"
  md: "11px"
  lg: "14px"
  xl: "22px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "18px"
  xl: "28px"
components:
  button-primary:
    backgroundColor: "{colors.eucalyptus}"
    textColor: "{colors.surface}"
    typography: "{typography.title}"
    rounded: "{rounded.lg}"
    padding: "15px"
  button-primary-hover:
    backgroundColor: "{colors.eucalyptus-deep}"
  button-primary-disabled:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.muted-ink}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
  slot-free:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "44px"
  slot-chosen:
    backgroundColor: "{colors.eucalyptus}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    height: "44px"
  visit-type-card:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "14px 16px 16px"
  visit-type-card-selected:
    backgroundColor: "{colors.eucalyptus}"
    textColor: "{colors.surface}"
  nav-item:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "10px 12px"
  nav-item-current:
    backgroundColor: "{colors.surface}"
  segmented-control:
    backgroundColor: "{colors.soft}"
    rounded: "{rounded.md}"
    padding: "3px"
  panel-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    padding: "24px"
  appointment-tile:
    backgroundColor: "{colors.tile-sage}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "10px 12px"
  notice-done:
    backgroundColor: "{colors.eucalyptus-tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "14px 16px"
---

# Design System: ClinicBook

## Overview

**Creative North Star: "The Soft Timetable"**

ClinicBook looks like a university timetable printed in chalk pastels: a gray-green ground, one eucalyptus action color, and sage, slate-blue and gray-lilac tiles that carry the appointments. The grid underneath is quiet, drawn with hairlines. The interface is calm and orderly, never clinical and never loud.

Density is moderate. Large rounded surfaces sit on the tinted ground, controls are tall and easy to hit, and one strong color marks the action or the current choice. Depth comes from three soft shadow levels, not from borders alone. Motion is short and physical: tiles lift on hover, press down on click, and follow the pointer when dragged.

The system holds the product's brand commitments: professional and creative at once, and not a generic hospital blue or teal, not a SaaS dashboard template, not playful, not a dense bureaucratic portal. Text meets WCAG 2.1 AA (the lowest measured pairing is 4.90:1).

**Key Characteristics:**
- One action color (eucalyptus) used for every primary action, selection and focus ring.
- Pastel tiles for appointment types, told apart by hue and never by color alone.
- Large radii on containers (22px) and tall controls (44px minimum for free times).
- Onest throughout, with tabular numerals for times and counts.
- Three shadow levels, tinted with the ink color rather than pure black.
- Phone and PC layouts share one design; the left rail becomes a bottom bar on phones.

## Colors

A gray-green, low-chroma palette with one deep eucalyptus accent and one claret reserved for attention.

### Primary
- **Eucalyptus** (#4E605C): the action color. Primary buttons, selected visit type, chosen time, selected day, current-item icon, count badges, the focus ring and the grip handle.
- **Deep Eucalyptus** (#3F504C): hover state of the primary button and the icon chip inside a selected visit-type card.
- **Eucalyptus Mist** (#DFE8E5): the success notice background and the secondary text on a selected visit-type card.

### Secondary
- **Claret** (#8A3048): attention only. The line under the page title, the "today" dot, the current-time line, error text and the "not saved" notice text.
- **Claret Tint** (#F6E4E9): fill of an error notice.
- **Claret Edge** (#E4BFC9): inset outline of an error notice.

### Tertiary
- **Sage Tile** (#D5E0DA): first appointment tile hue; also the current item in the phone bottom bar and the text selection color.
- **Gray-Lilac Tile** (#DDDFE8): second appointment tile hue.
- **Slate-Blue Tile** (#D7E0E6): third appointment tile hue.

### Neutral
- **Overcast Ground** (#EAEDEC): page background.
- **Rail Sage** (#D9E1DD): the left rail surface and the track behind the language switch.
- **Raised Sage** (#E8EDEA): hover on rail items and the user card in the rail.
- **Soft Paper** (#F2F4F4): resting fill of visit-type cards, segmented controls and the selected day's column; also the fill of a disabled primary button.
- **Ink** (#222A29): all primary text and the demo bar.
- **Muted Ink** (#55605F): secondary text, labels and captions.
- **Hairline** (#E3E8E7): grid lines and quiet inset outlines.
- **Edge** (#CCD5D2): stronger outlines on buttons and free times, and the selected day's grid lines.
- **White** (#FFFFFF): the main content surface, cards and free times.

### Named Rules
**The One Action Rule.** Eucalyptus marks what the person can do or has chosen, and nothing else. Claret marks what needs attention. A third emphasis color does not exist.

**The Tint Not Black Rule.** Every shadow is tinted with Ink (rgb 34 42 41), never pure black, so depth stays green-gray.

## Typography

**Display Font:** Onest (with system-ui, sans-serif)
**Body Font:** Onest (with system-ui, sans-serif)

**Character:** One humanist sans in weights 400 to 700 does all the work, bundled into the build so the offline file renders the same everywhere. Hierarchy comes from size and weight, with tight tracking on large figures. Tabular numerals are on for the whole page so times and counts line up.

### Hierarchy
- **Headline** (600, 30px, 1.2, -0.02em): the page title.
- **Figure** (600, 34px, 1.1, -0.02em): the selected date and time in the booking panel; 28px on phones.
- **Title** (600, 16px): section headings, the primary button label.
- **Body** (400, 15px, 1.45): running text.
- **Label** (500, 14px): buttons, rail items, toggles, hints.
- **Caption** (400 to 500, 13px): times under names, tile details, rail user role. 13px is the smallest size in the system.

### Named Rules
**The Thirteen Floor Rule.** No text goes below 13px. Muted Ink is the only dimmer text color, and it keeps at least 4.5:1 on the ground it sits on.

## Layout

The app is a three-column grid on PC: a 224px rail, a flexible main column, and a 336px side panel for the booking summary. Screens with no panel use two columns. The main column is one white sheet inset 18px from its edges. The week view is eight hour-rows tall (104px per row) with day columns that open when selected; the selected day shows free times, the others stay compact.

Spacing is a loose 4, 8, 12, 18, 28px rhythm: 8px between day columns and tiles, 12px between visit-type cards, 24 to 28px inside large surfaces. Visit types sit in four equal columns on PC and two on phones.

Below 900px the grid collapses to one column. The rail becomes a slim header, navigation moves to a fixed 68px bottom bar with icons above labels, the week grid is replaced by a horizontal day strip with a list of times (minimum 48px tall), and the booking summary becomes a pinned bar above the navigation. Printing hides the rail, panel and demo bar for the staff quick guide.

## Elevation & Depth

Hybrid: tonal layering first (ground, then rail, then white sheet), with three soft shadows for lift. Controls also use inset outlines (1px Hairline or Edge) instead of borders, and a 2px darker inset line along the bottom edge of tiles and the primary button gives them a pressed-paper feel.

### Shadow Vocabulary
- **Resting** (`box-shadow: 0 1px 2px rgb(34 42 41 / .10)`): small controls, tiles and segmented-control thumbs.
- **Raised** (`box-shadow: 0 1px 2px rgb(34 42 41 / .08), 0 8px 20px -6px rgb(34 42 41 / .18)`): the main sheet, cards, the current rail item, hovered tiles and free times.
- **Dragged** (`box-shadow: 0 2px 4px rgb(34 42 41 / .10), 0 18px 36px -8px rgb(34 42 41 / .32)`): the visit tile in the hand, the drag label, and the pinned phone bar.

### Named Rules
**The Lift On Hover Rule.** Interactive tiles rise 1 to 2px and move up one shadow level on hover, then settle on press. Static surfaces never lift.

## Shapes

Soft, rounded, and nested by size: 22px for the big sheet and cards, 14px for visit-type cards and the primary button, 11px for buttons, free times and rail items, 8 to 10px for small controls and chips, full circles for avatars and the "today" dot. Radii shrink as an element nests inside another so corners stay concentric. Outlines are drawn as inset rings, closed times use a diagonal hatch fill, and a conflicting or unconfirmed appointment is shown with a dashed outline and no shadow.

## Components

### Buttons
- **Shape:** 14px radius for the primary action, 11px for secondary.
- **Primary:** Eucalyptus fill, white 16px semibold text, 15px padding, full width inside its card, with a 2px darker inset bottom line and a tinted drop shadow.
- **Hover / Focus:** hover deepens to Deep Eucalyptus and lifts 2px; focus shows a 2px Eucalyptus outline offset 2px; press settles back.
- **Disabled:** Soft Paper fill, Muted Ink text, hairline ring, no shadow, not-allowed cursor.
- **Secondary:** white, Edge ring and resting shadow, 500 weight; hover swaps the ring to Eucalyptus and raises the shadow.

### Free times (slots)
- **Style:** white pills at least 44px tall, 11px radius, Edge ring, 14px semibold time.
- **Hover:** lift 2px with a 2px Eucalyptus ring; press scales to 0.96.
- **Chosen:** Eucalyptus fill, white text, check mark, plus a 30% Eucalyptus halo ring.
- **Own visit:** a draggable tile with a grip handle and a 2px Eucalyptus ring. While one is dragged, every free time gets a dashed outline, the time under the pointer fills and grows to 1.1, and the label at the pointer names the target.

### Visit-type cards
Four equal cards with a 40px white icon chip, name, length, and a 6px bar showing length against one hour. Resting on Soft Paper; hover lifts and turns white; selected fills with Eucalyptus and inverts the chip and bar. Disabled sits at 50% opacity.

### Appointment tiles
Pastel tiles (sage, lilac or slate) with the time in 24px semibold, a 13px detail line, 12px radius and a Resting shadow. Half-hour tiles shrink to 46px. Conflicts drop the fill to Soft Paper with a dashed outline.

### Segmented controls
A Soft Paper track with a hairline ring and 3px inset; the pressed option is a white thumb with a Resting shadow and 600 weight. Used for the day-range toggle, the staff view toggles (which scroll sideways when too wide) and the language switch.

### Navigation
The rail holds the brand mark in a Eucalyptus rounded square, icon-and-label items, a count badge in Eucalyptus, and the user card at the bottom. The current item is a white raised pill with a Eucalyptus icon. On phones it becomes a bottom bar where the current item sits on Sage Tile.

### Notices
A done notice is Eucalyptus Mist with a Eucalyptus icon. An error notice is Claret Tint with Claret text. Both are 14px, 14 to 16px of padding, with a 14 to 16px radius.

### Demo bar (prototype tool)
A fixed 44px Ink bar across the top with white 13px controls and a white pressed state. It is a prototype tool, kept visually apart from the product screens.

## Do's and Don'ts

### Do:
- **Do** use Eucalyptus for the single primary action and the current choice on a screen.
- **Do** keep every free time at least 44px high and give it a hover lift.
- **Do** tell appointment types apart by hue plus text, never by hue alone.
- **Do** draw outlines as inset rings and tint every shadow with Ink.
- **Do** keep 13px as the smallest text, and check Muted Ink for 4.5:1 on its background.
- **Do** show a visible 2px Eucalyptus focus outline on every control, and switch off motion under the reduced-motion setting.

### Don't:
- **Don't** use a generic hospital blue or teal, a SaaS dashboard template layout, a playful tone or a dense bureaucratic portal look (ruled out by the member in PRODUCT.md).
- **Don't** nest cards inside cards.
- **Don't** use emoji or decorative labels above headings.
- **Don't** introduce a new accent color; attention is Claret, action is Eucalyptus.
- **Don't** use pure black shadows.
