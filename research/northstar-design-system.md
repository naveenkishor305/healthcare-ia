---
version: alpha
name: Northstar Product Design System
description: A comprehensive, accessible, responsive design system for modern B2B SaaS products, created to stress-test Google Stitch across tokens, components, states, layouts, and multi-screen product flows.
colors:
  primary: "#335CFF"
  primary-hover: "#2446D8"
  primary-active: "#1E3AB8"
  primary-subtle: "#EEF2FF"
  primary-subtle-hover: "#E0E7FF"
  on-primary: "#FFFFFF"
  secondary: "#6E3CBC"
  secondary-hover: "#592EA0"
  secondary-active: "#472580"
  secondary-subtle: "#F5F0FF"
  on-secondary: "#FFFFFF"
  tertiary: "#0F766E"
  tertiary-hover: "#0B5F59"
  tertiary-subtle: "#ECFDFB"
  on-tertiary: "#FFFFFF"
  background: "#F5F7FB"
  surface: "#FFFFFF"
  surface-subtle: "#F8FAFC"
  surface-muted: "#F1F5F9"
  surface-raised: "#FFFFFF"
  surface-inverse: "#101828"
  on-surface: "#101828"
  on-surface-secondary: "#344054"
  on-surface-muted: "#667085"
  on-surface-disabled: "#475467"
  on-inverse: "#FFFFFF"
  border: "#D0D5DD"
  border-subtle: "#E4E7EC"
  border-strong: "#98A2B3"
  focus: "#335CFF"
  link: "#2446D8"
  link-hover: "#1E3AB8"
  success: "#027A48"
  success-hover: "#05603A"
  success-subtle: "#ECFDF3"
  on-success: "#FFFFFF"
  warning: "#B54708"
  warning-hover: "#93370D"
  warning-subtle: "#FFFAEB"
  on-warning: "#FFFFFF"
  error: "#B42318"
  error-hover: "#912018"
  error-subtle: "#FEF3F2"
  on-error: "#FFFFFF"
  info: "#175CD3"
  info-hover: "#1849A9"
  info-subtle: "#EFF8FF"
  on-info: "#FFFFFF"
  overlay: "rgba(16, 24, 40, 0.56)"
  skeleton: "#E4E7EC"
  chart-1: "#335CFF"
  chart-2: "#6E3CBC"
  chart-3: "#0F766E"
  chart-4: "#B54708"
  chart-5: "#B42318"
  chart-6: "#175CD3"
typography:
  display-xl:
    fontFamily: Inter
    fontSize: 64px
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: -0.04em
  display-lg:
    fontFamily: Inter
    fontSize: 52px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -0.035em
  display-md:
    fontFamily: Inter
    fontSize: 44px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.03em
  headline-xl:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: 650
    lineHeight: 1.25
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 650
    lineHeight: 1.3
    letterSpacing: -0.01em
  title-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: -0.005em
  title-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.4
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  label-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.25
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.25
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0.01em
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
  overline:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0.08em
rounded:
  none: 0px
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  2xl: 24px
  full: 9999px
spacing:
  space-0: 0px
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 20px
  space-6: 24px
  space-8: 32px
  space-10: 40px
  space-12: 48px
  space-16: 64px
  space-20: 80px
  space-24: 96px
  grid-columns-mobile: 4
  grid-columns-tablet: 8
  grid-columns-desktop: 12
  gutter-mobile: 16px
  gutter-tablet: 24px
  gutter-desktop: 24px
  margin-mobile: 16px
  margin-tablet: 32px
  margin-desktop: 48px
  content-max-width: 1280px
  reading-max-width: 720px
  sidebar-width: 272px
  sidebar-collapsed-width: 72px
  topbar-height: 64px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 12px
    height: 44px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 12px
    height: 44px
  button-primary-pressed:
    backgroundColor: "{colors.primary-active}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 12px
    height: 44px
  button-primary-disabled:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.on-surface-disabled}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 12px
    height: 44px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 12px
    height: 44px
  button-secondary-hover:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 12px
    height: 44px
  button-tertiary:
    backgroundColor: transparent
    textColor: "{colors.link}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 8px
    height: 40px
  button-danger:
    backgroundColor: "{colors.error}"
    textColor: "{colors.on-error}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 12px
    height: 44px
  button-danger-hover:
    backgroundColor: "{colors.error-hover}"
    textColor: "{colors.on-error}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 12px
    height: 44px
  icon-button:
    backgroundColor: transparent
    textColor: "{colors.on-surface-secondary}"
    rounded: "{rounded.md}"
    padding: 10px
    size: 40px
  icon-button-hover:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 10px
    size: 40px
  input-default:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 12px
    height: 44px
  input-focus:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 12px
    height: 44px
  input-error:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 12px
    height: 44px
  input-disabled:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.on-surface-disabled}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 12px
    height: 44px
  textarea:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 12px
    height: 120px
  select:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 12px
    height: 44px
  checkbox-unchecked:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.xs}"
    size: 20px
  checkbox-checked:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.xs}"
    size: 20px
  radio-unselected:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.full}"
    size: 20px
  radio-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    size: 20px
  switch-off:
    backgroundColor: "{colors.border-strong}"
    textColor: "{colors.on-inverse}"
    rounded: "{rounded.full}"
    width: 44px
    height: 24px
  switch-on:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    width: 44px
    height: 24px
  chip-default:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.on-surface-secondary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 8px
    height: 32px
  chip-selected:
    backgroundColor: "{colors.primary-subtle}"
    textColor: "{colors.primary-active}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 8px
    height: 32px
  badge-neutral:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.on-surface-secondary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 4px
    height: 24px
  badge-success:
    backgroundColor: "{colors.success-subtle}"
    textColor: "{colors.success}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 4px
    height: 24px
  badge-warning:
    backgroundColor: "{colors.warning-subtle}"
    textColor: "{colors.warning}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 4px
    height: 24px
  badge-error:
    backgroundColor: "{colors.error-subtle}"
    textColor: "{colors.error}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 4px
    height: 24px
  card-default:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 24px
  card-interactive:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 24px
  card-selected:
    backgroundColor: "{colors.primary-subtle}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 24px
  stat-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 20px
  table-header:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.on-surface-secondary}"
    typography: "{typography.label-sm}"
    padding: 12px
    height: 44px
  table-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    padding: 12px
    height: 52px
  table-row-hover:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    padding: 12px
    height: 52px
  nav-item:
    backgroundColor: transparent
    textColor: "{colors.on-surface-secondary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 12px
    height: 44px
  nav-item-hover:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 12px
    height: 44px
  nav-item-active:
    backgroundColor: "{colors.primary-subtle}"
    textColor: "{colors.primary-active}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 12px
    height: 44px
  tab-default:
    backgroundColor: transparent
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.label-md}"
    rounded: "{rounded.none}"
    padding: 12px
    height: 44px
  tab-active:
    backgroundColor: transparent
    textColor: "{colors.primary-active}"
    typography: "{typography.label-md}"
    rounded: "{rounded.none}"
    padding: 12px
    height: 44px
  pagination-item:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-secondary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    size: 40px
  pagination-item-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    size: 40px
  tooltip:
    backgroundColor: "{colors.surface-inverse}"
    textColor: "{colors.on-inverse}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: 8px
  toast:
    backgroundColor: "{colors.surface-inverse}"
    textColor: "{colors.on-inverse}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: 16px
  alert-info:
    backgroundColor: "{colors.info-subtle}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: 16px
  alert-success:
    backgroundColor: "{colors.success-subtle}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: 16px
  alert-warning:
    backgroundColor: "{colors.warning-subtle}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: 16px
  alert-error:
    backgroundColor: "{colors.error-subtle}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    padding: 16px
  modal:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.xl}"
    padding: 24px
    width: 560px
  drawer:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.none}"
    padding: 24px
    width: 440px
  popover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 12px
    width: 320px
  dropdown-item:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 10px
    height: 40px
  dropdown-item-hover:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 10px
    height: 40px
  empty-state:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-secondary}"
    rounded: "{rounded.lg}"
    padding: 32px
  skeleton:
    backgroundColor: "{colors.skeleton}"
    textColor: "{colors.on-surface-muted}"
    rounded: "{rounded.sm}"
    height: 16px
---

# Northstar Product Design System

## Overview

Northstar is a complete visual and interaction language for responsive B2B SaaS products. It is intentionally broad enough to test whether an AI design tool can maintain one coherent system while generating foundations, component libraries, dashboards, data-heavy workflows, settings screens, onboarding, authentication, billing, and mobile adaptations.

The system should feel:

- **Clear:** users should understand hierarchy and available actions without studying the interface.
- **Confident:** the product should feel dependable, mature, and suitable for important work.
- **Efficient:** dense information is acceptable when it remains scannable and well grouped.
- **Human:** restrained warmth should prevent the product from feeling sterile or overly technical.
- **Contemporary:** use crisp typography, balanced negative space, subtle depth, and disciplined color.
- **Accessible:** accessibility is a design constraint, not a final audit step.

### Product context

Assume the example product is a collaborative operations platform named **Northstar Workspace**. Teams use it to manage projects, tasks, clients, automations, analytics, files, billing, and member permissions.

The design system must support:

- Marketing and authentication surfaces
- Application shell and global navigation
- Dashboards and analytics
- Lists, tables, filters, bulk actions, and pagination
- Forms and validation
- Empty, loading, success, warning, and error states
- Modals, drawers, popovers, menus, and command palettes
- Onboarding and setup flows
- Billing and plan management
- User, team, role, and permission management
- Responsive desktop, tablet, and mobile experiences
- Light mode as the primary theme
- A dark-mode interpretation that preserves semantic intent
- Left-to-right layouts, with structures that can later adapt to RTL

### Audience

Primary users are operations managers, founders, project leads, analysts, and administrators. They value speed, legibility, predictable interaction patterns, and trustworthy data presentation more than decorative novelty.

### Visual personality

Use a **precision-with-warmth** aesthetic. The product should look structured and engineered, but not harsh. The dominant visual language is neutral surfaces, dark typography, disciplined blue interaction color, and sparse supporting accents.

Avoid glassmorphism, excessive gradients, neon glows, oversized decoration, playful blobs, or ornamental illustrations that compete with product information.

### Core principles

1. **One obvious primary action per view.**
2. **Hierarchy before decoration.**
3. **Recognition before recall.**
4. **Progressive disclosure for advanced controls.**
5. **Consistent component anatomy across contexts.**
6. **Status must never be communicated by color alone.**
7. **Responsive behavior should preserve task priority, not merely shrink layouts.**
8. **Every generated screen must include realistic content and complete states.**

## Colors

The palette uses cool neutrals for structure, a saturated accessible blue for interaction, purple and teal for controlled secondary accents, and conventional semantic colors for feedback.

### Color roles

- **Primary:** `#335CFF` is the main interaction color. Use it for the highest-priority button, active navigation, selected controls, focus treatment, key links, and limited chart emphasis.
- **Primary hover:** `#2446D8` deepens interactive elements on hover.
- **Primary active:** `#1E3AB8` indicates pressed or strongly selected states.
- **Primary subtle:** `#EEF2FF` provides a low-emphasis selected background.
- **Secondary:** `#6E3CBC` is used sparingly for secondary data series, premium features, or AI-assisted functionality.
- **Tertiary:** `#0F766E` supports complementary data and positive operational signals without replacing the success color.
- **Background:** `#F5F7FB` is the application canvas behind cards and panels.
- **Surface:** `#FFFFFF` is the default content surface.
- **Surface subtle:** `#F8FAFC` is used for table headers, grouped subsections, and low-emphasis zones.
- **Surface muted:** `#F1F5F9` is used for selected-neutral areas, disabled backgrounds, and quiet controls.
- **Surface inverse:** `#101828` is used for tooltips, dark toasts, and inverse regions.
- **On-surface:** `#101828` is the primary text color.
- **On-surface secondary:** `#344054` supports secondary copy and labels.
- **On-surface muted:** `#667085` supports metadata, placeholders, and low-emphasis information.
- **Border:** `#D0D5DD` defines controls and stronger separators.
- **Border subtle:** `#E4E7EC` separates rows and sections without creating visual noise.
- **Focus:** use the primary color with a visible outer ring.
- **Link:** use `#2446D8` for inline links to maintain adequate contrast against white.
- **Semantic colors:** success, warning, error, and info each have solid, hover, subtle, and on-color roles.

### Color application rules

- Use the primary color on no more than approximately 10% of a typical product screen.
- Reserve solid primary for the dominant action or strongest selection.
- Use neutral buttons for secondary actions.
- Use subtle semantic backgrounds for banners and inline feedback.
- Pair semantic color with an icon and explicit text label.
- Charts must use direct labels, legends, patterns, or markers in addition to hue.
- Do not use muted gray for essential information.
- Do not place body text on tinted surfaces unless contrast remains compliant.
- Do not use pure black; use the `on-surface` token.
- Do not use pure white as the page background when a layered application shell is intended.

### Dark-mode interpretation

When asked to generate dark mode:

- Map the page background to approximately `#0B1220`.
- Map default surfaces to approximately `#111827`.
- Map raised surfaces to approximately `#182230`.
- Map primary text to approximately `#F8FAFC`.
- Map secondary text to approximately `#CBD5E1`.
- Map muted text to approximately `#94A3B8`.
- Preserve the semantic meaning of primary, success, warning, error, and info.
- Reduce large-area saturation and use lighter interaction tints where required for contrast.
- Use borders and tonal layers before adding shadows.
- Never invert screenshots, logos, charts, or illustrations mechanically.

## Typography

Use **Inter** throughout the product for consistency, excellent UI legibility, and broad language support. The system uses scale, weight, spacing, and placement rather than multiple typefaces to establish hierarchy.

### Typographic hierarchy

- **Display styles:** use for marketing hero areas and rare onboarding moments, never for dense application screens.
- **Headline styles:** use for page titles, modal titles, major section headings, and important metric values.
- **Title styles:** use for card titles, panel headings, table group headings, and list-item titles.
- **Body styles:** use for instructions, descriptions, form values, table content, and explanatory copy.
- **Label styles:** use for controls, buttons, tabs, column headers, and navigation.
- **Caption:** use for timestamps, supporting metadata, and compact helper text.
- **Overline:** use sparingly for category labels or small uppercase section markers.

### Typography rules

- Default application body text is `body-md`.
- Default compact table and metadata text is `body-sm`.
- Primary buttons use `label-md`; large marketing buttons may use `label-lg`.
- Page titles normally use `headline-lg` on desktop and `headline-md` on mobile.
- Do not use display styles inside cards, dialogs, sidebars, or tables.
- Limit most product screens to three visible type sizes in any single region.
- Use a maximum of three weights on a screen: 400, 600/650, and 700.
- Sentence case is the default for UI labels.
- Use title case only for proper nouns and product names.
- Use uppercase only for short overlines, never for paragraphs or long buttons.
- Avoid centered text in product workflows. Center alignment is appropriate for empty states, confirmations, and focused marketing sections.
- Keep body-copy line length between approximately 45 and 80 characters.
- Use tabular numerals for aligned financial, time-series, or table data when supported.
- Truncate only when the full value can be revealed through expansion, tooltip, or detail view.
- Never shrink critical text below 12px to force content into a layout.

### Content style

- Buttons begin with clear verbs: "Create project," "Invite member," "Save changes."
- Avoid vague labels such as "Proceed," "Submit," or "Click here."
- Error messages explain what happened and how to recover.
- Empty states describe why the space is empty and provide a relevant next action.
- Confirmation dialogs name the object and consequence.
- Use concise, plain language rather than internal system terminology.

## Layout

Northstar uses a responsive grid, an 8px primary rhythm with a 4px micro-step, and clear containment. The layout must respond to task priority at each breakpoint.

### Breakpoints

Use these implementation targets:

- **Small mobile:** 320–479px
- **Mobile:** 480–767px
- **Tablet:** 768–1023px
- **Desktop:** 1024–1439px
- **Large desktop:** 1440px and above

### Grid

- Mobile: 4 columns, 16px outer margin, 16px gutter.
- Tablet: 8 columns, 32px outer margin, 24px gutter.
- Desktop: 12 columns, 48px outer margin, 24px gutter.
- Main content max width: 1280px.
- Long-form reading max width: 720px.
- Do not force all pages into one centered marketing container; application shells may use available width after navigation.
- Cards should align to grid columns and common baselines.
- Avoid arbitrary offsets that break the visual rhythm.

### Application shell

Desktop shell:

- Fixed or sticky left sidebar, 272px expanded and 72px collapsed.
- Top bar height: 64px.
- Main content begins after sidebar and top bar.
- Global search may appear in the top bar.
- Workspace switcher belongs near the top of the sidebar.
- Account and support controls belong at the bottom of the sidebar or right side of the top bar.
- Keep navigation visually quieter than page content.

Tablet shell:

- Use a collapsible navigation drawer.
- Preserve top-level actions in the top bar.
- Allow dense tables to become horizontally scrollable or transform into prioritized rows.

Mobile shell:

- Replace persistent sidebar with a navigation drawer or bottom navigation when there are five or fewer primary destinations.
- Keep one primary action visible when it is central to the task.
- Move secondary filters into a modal sheet or drawer.
- Convert wide tables into cards or prioritized list rows; do not scale the entire desktop table down.
- Use sticky bottom actions only when they do not obscure content or system navigation.

### Page anatomy

A standard application page should contain:

1. Breadcrumbs when users can enter from multiple hierarchy levels.
2. Page header with title, concise supporting text, and actions.
3. Optional status or alert region.
4. Optional tabs or local navigation.
5. Filter/search/action bar.
6. Primary content region.
7. Pagination or result summary.
8. Empty, loading, error, and success states as relevant.

### Spacing behavior

- 4px: icon-to-label micro alignment or tightly related metadata.
- 8px: label-to-control, icon-to-text, compact inline gaps.
- 12px: compact control padding and small stacked groups.
- 16px: default gap inside small components.
- 24px: default card padding and section grouping.
- 32px: separation between major groups inside a page.
- 48px: separation between page-level sections.
- 64–96px: marketing sections and major vertical transitions.

Use proximity to communicate relationship. Do not put dividers between every item when spacing can establish grouping.

### Responsive component behavior

- Buttons may become full width on mobile only when this improves task completion.
- Button groups stack vertically below 480px when labels would wrap.
- Modals become full-screen dialogs or bottom sheets on narrow mobile.
- Side drawers become full-width overlays on mobile.
- Form grids collapse from two columns to one column.
- Stats grids collapse from four to two to one columns based on content width.
- Toolbars allow wrapping only when grouping remains understandable; otherwise move overflow actions into a menu.
- Charts retain readable labels and minimum plot height rather than compressing indefinitely.
- Data tables pin the highest-priority identifier column when horizontally scrolling.

## Elevation & Depth

Depth is subtle and primarily communicated through tonal layering, borders, and overlap. Shadows should clarify hierarchy, not decorate every object.

### Elevation levels

- **Level 0 – Canvas:** application background; no shadow.
- **Level 1 – Surface:** default cards and panels; use a subtle border and no shadow or an extremely light shadow.
- **Level 2 – Raised:** dropdowns, popovers, sticky toolbars, and hover-lift cards; use a soft, compact shadow.
- **Level 3 – Overlay:** modals, drawers, command palettes; use a larger soft shadow plus overlay scrim.
- **Level 4 – Temporary:** drag previews or critical floating surfaces; strongest shadow, used rarely.

### Shadow guidance

Suggested CSS interpretation:

- Level 1: `0 1px 2px rgba(16, 24, 40, 0.05)`
- Level 2: `0 4px 12px rgba(16, 24, 40, 0.10)`
- Level 3: `0 16px 40px rgba(16, 24, 40, 0.16)`
- Level 4: `0 24px 56px rgba(16, 24, 40, 0.22)`

### Rules

- Default cards should not all appear to float.
- Use one elevation change at a time: tone, border, or shadow—not all at maximum strength.
- Hover elevation is appropriate only for genuinely clickable surfaces.
- Do not use inner shadows for standard inputs.
- Sticky elements need a divider or subtle shadow only after content scrolls beneath them.
- Overlay scrim uses the `overlay` token and must preserve enough context for orientation.

### Motion

Use motion to explain change, hierarchy, and causality.

- Micro-interaction duration: 100–160ms.
- Standard component transition: 160–220ms.
- Large overlay or page transition: 220–320ms.
- Use ease-out for entering and ease-in for leaving.
- Avoid springy motion in serious administrative workflows.
- Respect reduced-motion preferences by removing nonessential transforms and parallax.
- Loading indicators should communicate activity without flashing.
- Skeletons may use a restrained shimmer, but do not animate large areas aggressively.

## Shapes

The shape language is softly geometric. Corners are visibly rounded but not pill-shaped by default.

### Radius usage

- 0px: dividers, table underlines, edge-to-edge structures.
- 4px: checkboxes, compact code tags, tiny indicators.
- 6px: small menus and compact utility elements.
- 8px: default buttons, inputs, tabs with containers, and standard controls.
- 12px: cards, panels, alerts, and popovers.
- 16px: modals, prominent panels, and large media containers.
- 24px: hero panels or special onboarding surfaces.
- Full radius: avatars, status dots, badges, chips, and switches.

### Shape rules

- Keep nested radii proportional: a child inside a rounded parent should use a smaller radius.
- Do not mix sharp cards with highly rounded controls on the same screen without a clear semantic reason.
- Pills are reserved for compact status, filters, tags, and toggle groups.
- Avatars are circular unless a branded organization mark requires a rounded square.
- Icons use a consistent optical box and stroke weight.
- Use 1.5–2px icon strokes at 20–24px sizes.
- Prefer familiar outlined icons for navigation and actions.
- Filled icons may indicate active states or status, but do not mix icon families.

### Imagery and illustration

- Product screenshots should be crisp and realistic.
- Use illustrations primarily for onboarding, empty states, or explanatory moments.
- Illustration style should be geometric, restrained, and derived from the palette.
- Avoid generic 3D characters, glossy plastic objects, or unrelated stock photography.
- Photography, when used, should feel candid, competent, and inclusive.
- Never use imagery as a substitute for clear UI hierarchy.

## Components

Generate components as a documented library with anatomy, variants, states, behavior, responsive rules, and usage examples. Every interactive component must include default, hover, focus-visible, pressed/active, disabled, loading, and error states where relevant.

### Global component requirements

For every component:

- Name layers and variants consistently.
- Use design tokens rather than one-off values.
- Show at least one realistic usage example.
- Include keyboard and screen-reader behavior.
- Define minimum touch target of 44×44px for primary mobile interactions.
- Preserve visible focus treatment.
- Avoid relying on placeholder text as the only label.
- Indicate destructive actions through wording, color, and confirmation.
- Show content overflow behavior.
- Show light and dark interpretations when requested.
- Provide compact and comfortable density only where density materially affects the workflow.

### Buttons

Variants:

- Primary
- Secondary outlined
- Tertiary/ghost
- Destructive
- Link button
- Icon-only
- Split button
- Button with leading icon
- Button with trailing icon
- Loading button

Sizes:

- Small: 36px height
- Medium: 44px height
- Large: 52px height

Rules:

- Use one solid primary button per action group.
- Secondary buttons use a visible border.
- Ghost buttons are appropriate in toolbars and low-emphasis contexts.
- Icon-only buttons require tooltips and accessible labels.
- Loading state retains button width and replaces or precedes the label with a spinner.
- Disabled buttons remain legible but visually inactive.
- Destructive primary actions use the error color only at the point of confirmation.

### Links

- Inline links are underlined on hover and focus.
- Links must remain visually distinct from body text.
- External links may use an external-link icon when the destination shift matters.
- Never style a destructive action as an ordinary link without clear wording.

### Form fields

Include:

- Text input
- Search input
- Password input with reveal control
- Number input
- URL input
- Email input
- Phone input
- Textarea
- Select
- Combobox/autocomplete
- Date picker
- Date-range picker
- Time picker
- File upload
- Slider
- Checkbox
- Radio group
- Switch

Anatomy:

1. Persistent label
2. Optional required indicator
3. Input container
4. Optional leading/trailing icon
5. Optional helper text
6. Validation or error message
7. Optional character count

States:

- Empty
- Filled
- Hover
- Focus
- Disabled
- Read-only
- Error
- Success
- Loading
- Autocomplete open

Rules:

- Focus uses a 2px primary outline plus sufficient offset.
- Error uses a visible error border, icon, and message.
- Do not validate aggressively while the user is still typing unless immediate feedback is beneficial.
- Preserve entered values after an error.
- Use fieldsets and legends for grouped choices.
- Search input may use a clear control when populated.
- File upload must show supported formats, size limits, progress, success, and failure.

### Selection controls

- Checkbox for independent multiple selection.
- Radio for exactly one choice in a set.
- Switch for an immediate on/off setting.
- Segmented control for a small set of mutually exclusive views.
- Selected states include shape/icon changes, not color alone.
- Entire label row should be clickable where appropriate.

### Cards

Variants:

- Default content card
- Interactive card
- Selected card
- Stat card
- Media card
- Pricing card
- Empty-state card
- Drag-and-drop card

Rules:

- Do not place a card inside a card without a clear hierarchy.
- Interactive cards need hover, focus, and selected treatment.
- If the whole card is clickable, nested actions must remain independently operable.
- Stat cards show label, value, comparison, and optional sparkline.
- Keep card headers aligned and actions predictable.

### Navigation

Include:

- Expanded sidebar
- Collapsed sidebar
- Top bar
- Mobile navigation drawer
- Breadcrumbs
- Tabs
- Pagination
- Stepper
- Command palette
- Workspace switcher
- User account menu

Sidebar behavior:

- Active item uses primary-subtle background and primary-active text/icon.
- Parent navigation may expand to reveal children.
- Collapsed mode uses icons with tooltips.
- Groups use concise labels and consistent spacing.
- Persist state when appropriate.
- Avoid more than two visible levels of nesting.

Tabs:

- Use for peer views within the same context.
- Preserve active tab through navigation where appropriate.
- Allow horizontal scrolling on mobile rather than wrapping tab labels.
- Include counts only when useful.

Breadcrumbs:

- Use for hierarchy, not browsing history.
- Collapse middle items on narrow widths.
- Current page is plain text rather than a redundant link.

Pagination:

- Show current range and total when meaningful.
- Use cursor-based "Load more" for feeds; use numbered pagination for addressable datasets.
- Ensure keyboard focus order is logical.

### Tables and data grids

Include:

- Standard table
- Sortable table
- Selectable table
- Expandable rows
- Editable cells
- Sticky header
- Bulk action toolbar
- Column visibility menu
- Filtered state
- Empty state
- Loading skeleton
- Error state

Rules:

- Left-align text; right-align numbers.
- Use tabular numerals.
- Column headings remain concise and sortable state is explicit.
- Row hover supports scanning but is not the only indicator of clickability.
- Use checkboxes for multi-select and show selected count.
- Bulk actions appear only after selection.
- Keep destructive bulk actions separated.
- On mobile, preserve the entity name, status, and highest-priority action; move secondary fields into the detail view.
- Provide horizontal scrolling only when a responsive list/card representation would damage task efficiency.
- Never create a dense grid with unreadably small text.

### Filters and search

Include:

- Global search
- Local search
- Filter chips
- Filter popover
- Advanced filter drawer
- Saved views
- Sort menu
- Active-filter summary
- Clear-all action

Rules:

- Search and filter results update predictably.
- Show active filter count.
- Preserve filters when users open a detail view and return.
- Support empty results with a clear recovery action.
- Do not hide frequently used filters behind multiple layers.
- Saved views should display ownership and sharing status.

### Feedback and status

Include:

- Inline validation
- Alert banners
- Toasts
- Progress bars
- Circular progress
- Skeleton loaders
- Spinners
- Empty states
- Error states
- Success confirmations
- Offline state
- Permission-denied state

Toast rules:

- Use for transient confirmation.
- Do not use a toast for information requiring a decision.
- Include an undo action when feasible.
- Keep important errors visible in context.

Alert rules:

- Alerts contain icon, title, message, and optional action.
- Use semantic subtle backgrounds.
- Dismissal must not remove unresolved critical information permanently.

Loading rules:

- Use skeletons when structure is known.
- Use spinners for compact unknown-duration actions.
- Avoid blocking the full page for a local update.
- Prevent layout shift when content loads.

Empty-state anatomy:

1. Small relevant icon or illustration
2. Specific title
3. One-sentence explanation
4. Primary next action
5. Optional secondary help link

### Overlays

Include:

- Modal dialog
- Confirmation dialog
- Full-screen dialog
- Drawer
- Bottom sheet
- Popover
- Dropdown menu
- Context menu
- Tooltip

Modal rules:

- Trap focus while open.
- Return focus to the trigger on close.
- Escape closes noncritical dialogs.
- Destructive confirmations name the affected object.
- Default width is 560px; use narrower for confirmations and wider for complex forms.
- On mobile, use full-screen or near-full-screen presentation when content is substantial.

Drawer rules:

- Use for contextual details, filters, or secondary workflows.
- Do not place the primary application flow permanently inside a drawer.
- Desktop width defaults to 440px.
- Mobile drawers become full width.

Tooltip rules:

- Use for clarification, not essential instructions.
- Trigger on hover and keyboard focus.
- Keep content short.
- Do not place interactive content inside a simple tooltip.

Menus:

- Support keyboard navigation.
- Group related actions.
- Use separators sparingly.
- Place destructive actions last and visually separated.
- Show shortcuts when useful.

### Avatars, badges, chips, and tags

Avatar sizes:

- 24px, 32px, 40px, 48px, 64px.

Avatar fallback:

- Use initials with a stable background.
- Use organization logos in rounded-square containers.
- Show presence separately from avatar imagery.

Badges:

- Use for compact status.
- Include text; do not use a colored dot alone for critical status.
- Keep badge labels to one or two words.

Chips:

- Use for filters, tags, and compact selections.
- Removable chips include a clear remove action.
- Avoid using chips as a replacement for every button.

### Charts and data visualization

Include:

- Line chart
- Area chart
- Bar chart
- Stacked bar chart
- Donut chart
- Sparkline
- Progress ring
- Heatmap
- Metric summary

Rules:

- Begin axes at zero when nonzero baselines would mislead.
- Label important values directly.
- Use no more than six categorical colors in one chart.
- Use primary for the most important series and neutralize comparison series.
- Provide a table or accessible summary for complex data.
- Tooltips show label, value, unit, and comparison.
- Legends are interactive only when hiding series is useful.
- Avoid 3D charts.
- Avoid decorative gradients that distort perception.
- Empty and loading chart states must be designed.

### Date, time, and scheduling

- Clearly display timezone when users coordinate across locations.
- Use locale-aware date formats.
- Use calendar pickers for date selection, but allow keyboard input when efficient.
- Date-range selection shows start, end, duration, and invalid range feedback.
- Relative labels such as "Today" should include exact date when ambiguity matters.

### File and content management

Include:

- File list
- Grid view
- Upload zone
- Upload progress
- Preview panel
- Version history
- Share dialog
- Permission controls
- Empty folder state

Rules:

- Show filename, type, size, owner, modified time, and status.
- Long filenames truncate in the middle or reveal the full value.
- Upload errors retain the failed file and explain recovery.
- Dangerous file operations require clear confirmation.

### Authentication and onboarding

Include:

- Sign in
- Sign up
- Forgot password
- Reset password
- Email verification
- Two-factor authentication
- Social/SSO sign in
- Workspace creation
- Invite teammates
- Guided setup checklist

Rules:

- Keep authentication forms focused and narrow.
- Provide clear password requirements before failure.
- Preserve email addresses across adjacent steps.
- Indicate progress in multistep onboarding.
- Let users skip optional setup and return later.
- Avoid celebratory visual overload in professional workflows.

### Billing and plans

Include:

- Plan comparison
- Current plan card
- Usage meter
- Payment method
- Invoice table
- Upgrade modal
- Cancellation flow
- Failed-payment alert

Rules:

- Show billing period, currency, tax handling, renewal date, and prorating behavior.
- Distinguish current plan from recommended plan.
- Do not use deceptive hierarchy or hidden cancellation.
- Confirmation screens summarize the financial consequence.

### Permissions and administration

Include:

- Member table
- Role selector
- Permission matrix
- Invite dialog
- Pending invites
- Audit log
- API key management

Rules:

- Use plain-language permission descriptions.
- Separate view, create, edit, delete, and administrative powers.
- API keys are masked and shown only once after creation.
- High-risk permission changes require confirmation and may require reauthentication.
- Audit logs include actor, action, target, timestamp, and context.

### Component documentation layout

When generating the design-system library, use this structure for each component page:

1. Component name and concise purpose
2. Anatomy diagram
3. Variants
4. Sizes
5. States
6. Usage guidance
7. Do and do not examples
8. Responsive behavior
9. Accessibility notes
10. Realistic product example

### Required design-system library screens

Generate dedicated library screens for:

1. Foundations overview
2. Color tokens and semantic roles
3. Typography scale
4. Spacing and grid
5. Radius, borders, elevation, and motion
6. Iconography and imagery
7. Buttons and links
8. Form inputs
9. Selection controls
10. Navigation
11. Cards and content containers
12. Tables and data grids
13. Filters and search
14. Feedback and status
15. Overlays and menus
16. Badges, chips, avatars, and tags
17. Charts and data visualization
18. Responsive patterns
19. Accessibility patterns
20. Content and UX writing

### Required product test screens

Use the system to generate these realistic product screens:

1. Sign-in screen
2. Create-workspace onboarding
3. Dashboard overview
4. Projects list with filters
5. Project detail with tabs
6. Kanban task board
7. Data table with bulk selection
8. Analytics dashboard with charts
9. New-project form with validation
10. Team members and permissions
11. Billing and usage
12. Settings
13. Notification center
14. Empty state
15. Loading state
16. Error state
17. Mobile dashboard
18. Mobile project list
19. Mobile create-task flow
20. Dark-mode dashboard

## Do's and Don'ts

### Do

- Do use the token values in the YAML front matter as the source of truth.
- Do generate reusable components before composing product screens.
- Do keep component anatomy consistent across desktop and mobile.
- Do show realistic content, not lorem ipsum.
- Do include all important interaction states.
- Do maintain at least WCAG AA contrast for normal text and controls.
- Do use visible keyboard focus.
- Do make touch targets at least 44×44px on mobile.
- Do preserve user-entered data after recoverable errors.
- Do use progressive disclosure for advanced configuration.
- Do keep page actions in predictable locations.
- Do pair color with text, icon, shape, or pattern for status.
- Do create responsive alternatives based on task priority.
- Do design loading, empty, error, permission, and offline states.
- Do use concise labels that describe the action.
- Do keep destructive actions visually and spatially distinct.
- Do preserve context when opening drawers, modals, and detail views.
- Do make charts readable without depending on hue alone.
- Do use icons from one coherent family.
- Do maintain a consistent 8px rhythm with 4px micro-adjustments.

### Don't

- Don't invent new colors, fonts, radii, or spacing values without a documented need.
- Don't use more than one solid primary action in the same action group.
- Don't use gradients as the default treatment for buttons or cards.
- Don't use glassmorphism, neon glow, or decorative blur.
- Don't make every surface a floating card.
- Don't use excessive shadows or overly rounded containers.
- Don't shrink desktop UI to create mobile UI.
- Don't hide essential actions exclusively inside hover states.
- Don't use placeholder text as a field label.
- Don't communicate errors or status by color alone.
- Don't place long paragraphs inside tooltips or toasts.
- Don't use a modal when an inline flow would be simpler.
- Don't use a drawer for the product's primary workflow.
- Don't make disabled text too faint to read.
- Don't truncate critical values without a way to reveal them.
- Don't use more than six categorical chart colors.
- Don't use 3D charts or misleading axes.
- Don't create dense tables with text smaller than 12px.
- Don't center-align complex forms, tables, or application navigation.
- Don't use lorem ipsum, "John Doe," or meaningless placeholder metrics.
- Don't use deceptive billing patterns or obscure cancellation.
- Don't omit keyboard, focus, loading, and error behavior from component documentation.

### Accessibility acceptance criteria

A generated design passes the baseline test only when:

- Normal text reaches at least 4.5:1 contrast.
- Large text reaches at least 3:1 contrast.
- Meaningful UI graphics and control boundaries reach at least 3:1 where required.
- Keyboard users can reach and operate every control.
- Focus is always visible and not obscured.
- Headings follow a logical hierarchy.
- Form fields have persistent programmatic labels.
- Errors are associated with the relevant fields.
- Dialogs manage focus correctly.
- Touch targets are appropriately sized.
- Zoom to 200% does not cause loss of content or functionality.
- Reduced-motion preferences are respected.
- Charts have text summaries or accessible alternatives.
- Status is not conveyed by color alone.
- Mobile screens support portrait layouts down to 320px without horizontal page scrolling, except intentional data-grid regions.

### Consistency acceptance criteria

The generated system passes the consistency test only when:

- Identical components use identical anatomy and tokens on every screen.
- Button hierarchy is stable across contexts.
- Spacing uses the defined scale.
- Page headers, tabs, cards, forms, tables, and dialogs follow repeatable patterns.
- Responsive screens preserve visual identity and interaction logic.
- New components look like members of the same family.
- Light and dark modes preserve semantic hierarchy.
- Component states are complete and visually distinguishable.
- Generated code, when exported, uses reusable classes/components rather than repeated one-off styling.
