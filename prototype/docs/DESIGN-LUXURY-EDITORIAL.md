# Design Style: Luxury / Editorial

> **Project design guide for KiND.PRers prototype.**  
> Source: Luxury / Editorial design system. Apply to all UI work in this repo.

## Design Philosophy

Elegance through restraint, precision, and depth. High-end fashion magazine / luxury brand aesthetic (Vogue, Aesop, Hermès). Exquisite typography hierarchy, generous negative space, slow cinematic motion, intentional asymmetry, layered depth via subtle shadows.

**Vibe**: Sophisticated, Timeless, Expensive, Serene, Curated, Deliberate, Editorial, Tactile.

## Design Tokens

| Token | Value | Usage |
|-------|-------|--------|
| Background | `#F9F8F6` | Warm Alabaster — never pure white |
| Foreground | `#1A1A1A` | Rich Charcoal — never pure black |
| Muted BG | `#EBE5DE` | Pale Taupe surfaces |
| Muted FG | `#6C6863` | Captions, metadata |
| Accent | `#D4AF37` | Metallic Gold — hover, focus, emphasis only |
| Crisis | `#8B2635` | Rare — DEFCON / crisis banners only |

**Typography**: Playfair Display (headings), Inter (body/UI).  
**Radius**: `0` everywhere.  
**Motion**: 500–700ms UI; 1500–2000ms images.  
**Images**: Grayscale default → color on hover.

## Implementation

- Tokens: `src/index.css` (`@theme`)
- Shell: `EditorialShell` (grid lines + paper noise)
- Components: `LuxuryButton`, `LuxuryCard`, `Overline`, `PageHeader`, etc.
- Regenerate public skill: `npm run skill:build-public`

See full specification in the design-system document provided to the engineering team (sections: Components, Layout, Anti-Patterns, Accessibility).
