# Sukkar Pâtisserie (سكّر): Dubai patisserie (fictional demo)

## Idea
Pastry is the hero. The brand word itself is cut out of a macaron photograph: the letters are windows onto the pastry, and the
photo drifts inside them as you scroll. Everything else is soft, sweet and quick.

## Palette
- Cream `#fff6ea` (page), Blush `#f7d9d3` (soft bands), Raspberry `#b3123f` (accent, buttons), Cocoa `#2a1a16` (text, dark band),
  Pistachio `#c9d79a` (small highlights).
- Contrast: cocoa on cream 14:1, white on raspberry 6.6:1, cream on cocoa 14:1.

## Fonts (self-hosted, @fontsource)
- Display: Young Serif (EN) + Lalezar (AR). Body: Karla (EN) + Noto Sans Arabic (AR).
- Arabic: no italic, no letter-spacing, headings line-height 1.3.

## Hero layout (new for the portfolio)
Small copy and buttons sit at the top; one enormous word fills the full width at the bottom edge, anchored to the page like a
shop sign. No centred stack, no full-bleed photo: the photo only lives inside the letters.

## Main effect: mask reveal
`background-clip:text` on the brand word with a macaron photograph. A scrubbed ScrollTrigger moves the background position from
top to bottom of the photo while the hero scrolls away. Reduced motion: the photo stays still inside the letters. Browsers
without clip support fall back to a solid raspberry word. Small touch: cards tilt and lift on hover.

## Spacing and shape
8 px grid, section padding `clamp(72px,10vw,140px)`, radius 24 px on photos, pill buttons, staggered card columns.

## Content rules
Every price, time and review is marked sample in both languages. The form sends nothing.
