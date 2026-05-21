---
name: Alpine Precision
colors:
  surface: '#fbf9f8'
  surface-dim: '#dbdad9'
  surface-bright: '#fbf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f3'
  surface-container: '#efeded'
  surface-container-high: '#e9e8e7'
  surface-container-highest: '#e4e2e2'
  on-surface: '#1b1c1c'
  on-surface-variant: '#5c403b'
  inverse-surface: '#303031'
  inverse-on-surface: '#f2f0f0'
  outline: '#906f6a'
  outline-variant: '#e5bdb7'
  surface-tint: '#bc160e'
  primary: '#b10806'
  on-primary: '#ffffff'
  primary-container: '#d52b1e'
  on-primary-container: '#fff1ef'
  inverse-primary: '#ffb4a8'
  secondary: '#5f5e5f'
  on-secondary: '#ffffff'
  secondary-container: '#e2dfe0'
  on-secondary-container: '#636263'
  tertiary: '#565858'
  on-tertiary: '#ffffff'
  tertiary-container: '#6e7070'
  on-tertiary-container: '#f4f4f4'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad5'
  primary-fixed-dim: '#ffb4a8'
  on-primary-fixed: '#410000'
  on-primary-fixed-variant: '#930001'
  secondary-fixed: '#e5e2e3'
  secondary-fixed-dim: '#c8c6c7'
  on-secondary-fixed: '#1b1b1c'
  on-secondary-fixed-variant: '#474647'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c7'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#fbf9f8'
  on-background: '#1b1c1c'
  surface-variant: '#e4e2e2'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 64px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
  editorial-md:
    fontFamily: Newsreader
    fontSize: 20px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0.01em
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '800'
    lineHeight: '1.0'
    letterSpacing: 0.1em
spacing:
  unit: 4px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 16px
  container-max-width: 1440px
---

## Brand & Style

The design system is rooted in the "Alpine Precision" aesthetic—a contemporary evolution of Swiss International Style tailored for the high-stakes world of Public Relations. It targets C-suite executives and elite PR practitioners who require a tool that mirrors the authority, clarity, and reliability of a luxury Swiss timepiece. 

The visual language is characterized by **Minimalism** and **High-Contrast Boldness**. It utilizes a rigorous grid-based architecture to manage complex data, ensuring that "Digital Employees" (AI agents) are presented not as novelties, but as sophisticated, professional extensions of the workforce. During crisis management scenarios, the UI shifts into a high-alert state, utilizing stark color inversions to command immediate attention and facilitate rapid decision-making.

## Colors

The palette is restricted to a tri-color signature: Alpine Red, Charcoal, and White. 

- **Alpine Red (#D52B1E):** Used sparingly for primary actions and "Crisis Mode" states. It represents urgency and passion within a disciplined framework.
- **Charcoal (#1A1A1B):** The foundational color for typography and structural elements, providing a grounded, professional weight.
- **White (#FFFFFF) & Fog (#F4F4F4):** These provide the essential whitespace required for the Swiss aesthetic, separating data modules without visual noise.

In "Crisis Mode," the UI should utilize a dark-mode inversion or heavy red accents to indicate a state of high-value intervention.

## Typography

Typography in the design system follows a dual-path strategy. **Hanken Grotesk** provides the structural, geometric authority required for headlines and navigation. Its sharp terminals and tight kerning evoke engineering precision.

For AI-generated PR content and long-form editorial drafts, **Newsreader** is employed. This serif typeface introduces a "literary" quality, making AI outputs feel curated and authoritative rather than purely technical. 

- Use `label-caps` for all metadata and "Digital Employee" status indicators.
- Use `editorial-md` specifically for generated press releases or messaging drafts.
- Hierarchy is maintained through drastic weight changes rather than color shifts.

## Layout & Spacing

This design system utilizes a **Fixed 12-Column Grid** for desktop views to ensure mathematical symmetry. The layout philosophy is "Data Density via Clarity," where information is packed tightly but remains legible through a strict 4px/8px baseline rhythm.

- **Desktop:** 12 columns, 24px gutters, 64px outside margins.
- **Tablet:** 8 columns, 16px gutters, 32px outside margins.
- **Mobile:** 4 columns, 16px gutters, 16px outside margins.

Information modules should be separated by hard lines (1px) rather than soft shadows. Whitespace is used as a functional separator to group related "Digital Employee" tasks and data visualizations.

## Elevation & Depth

To maintain the Swiss Luxury aesthetic, this design system avoids traditional drop shadows. Depth is achieved through **Tonal Layers** and **1px Borders**.

- **Level 0 (Background):** Pure White (#FFFFFF).
- **Level 1 (Modules/Cards):** Soft Grey (#F4F4F4) or 1px Charcoal border.
- **Level 2 (Modals/Popovers):** High-contrast Charcoal (#1A1A1B) with White text.

Visual hierarchy is established through "stacking" rather than "floating." When an element is prioritized, it should use a high-contrast background color or a thicker 2px border rather than a shadow. This reinforces the tactile, engineered feel of the platform.

## Shapes

The design system adopts a **Sharp (0px)** roundedness policy. Every UI element—including buttons, input fields, and "Digital Employee" avatars—features 90-degree corners. This evokes a sense of architectural rigor and unwavering precision.

Minor exceptions are made for "Status Pips" (circular indicators) to differentiate live status from structural UI components. All other containers must adhere to the hard-edge rule to maintain the "Alpine Precision" identity.

## Components

### Buttons
Buttons are strictly rectangular. The **Primary Button** is Charcoal with White text; the **Crisis Button** is Alpine Red. On hover, buttons should invert their color scheme rather than shifting opacity.

### Digital Employee Avatars
Avatars are presented as high-resolution, square-cut images. Status is indicated by a 2px stroke on the bottom edge: Green for "Active/Analyzing," Red for "Crisis Response," and Grey for "Standby."

### Data Modules
Modules (Cards) do not have shadows. They are defined by a 1px #E5E5E5 border. Headers within modules should use the `label-caps` typography to clearly categorize data points.

### Input Fields
Inputs are minimal: a single bottom border (2px) that turns Red on focus. Labels always sit above the input in `label-caps`.

### Status Indicators
For high-value scenarios, use full-width "Alert Banners" in Alpine Red. Text must be White and set in `headline-lg` to ensure zero ambiguity during PR emergencies.