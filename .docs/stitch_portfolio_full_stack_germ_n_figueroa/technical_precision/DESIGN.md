---
name: Emerald Cyber-Portfolio
colors:
  surface: '#0e1511'
  surface-dim: '#0a0f0b'
  surface-bright: '#343b36'
  surface-container-lowest: '#09100c'
  surface-container-low: '#19221b'
  surface-container: '#1d261f'
  surface-container-high: '#242c27'
  surface-container-highest: '#2f3632'
  on-surface: '#dde4dd'
  on-surface-variant: '#c2c9c1'
  inverse-surface: '#dde4dd'
  inverse-on-surface: '#2b322d'
  outline: '#86948a'
  outline-variant: '#414942'
  surface-tint: '#4edea3'
  primary: '#4edea3'
  on-primary: '#003824'
  primary-container: '#10b981'
  on-primary-container: '#00422b'
  inverse-primary: '#006c49'
  secondary: '#b8cbbd'
  on-secondary: '#24342a'
  secondary-container: '#3a4b40'
  on-secondary-container: '#a7baac'
  tertiary: '#89d8a0'
  on-tertiary: '#00391c'
  tertiary-container: '#65b37e'
  on-tertiary-container: '#004322'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#6ffbbe'
  primary-fixed-dim: '#4edea3'
  on-primary-fixed: '#002113'
  on-primary-fixed-variant: '#005236'
  secondary-fixed: '#d4e7d9'
  secondary-fixed-dim: '#b8cbbd'
  on-secondary-fixed: '#0f1f16'
  on-secondary-fixed-variant: '#3a4b40'
  tertiary-fixed: '#a4f4ba'
  tertiary-fixed-dim: '#89d8a0'
  on-tertiary-fixed: '#00210e'
  on-tertiary-fixed-variant: '#00522b'
  background: '#0a0f0b'
  on-background: '#dde4dd'
  surface-variant: '#2f3632'
  emerald-glow: rgba(16, 185, 129, 0.2)
typography:
  h1:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  h1-mobile:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  h2:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  h3:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  code-label:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.05em
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.4'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  section-gap: 120px
  container-max: 1200px
---

## Brand & Style
The brand identity is "Emerald Cyber-Portfolio," a high-performance, technical aesthetic designed for a Senior Systems Analyst. It evokes a sense of deep technical expertise, stability, and modern cloud-native architectural precision. 

The design style is a sophisticated blend of **Glassmorphism** and **Modern Corporate Dark Mode**. It utilizes translucent layers with backdrop blurs, subtle glowing accents (emerald pulse), and high-fidelity typography to create a "command center" feel. The interface feels "alive" through the use of soft background blobs and micro-interactions that signal responsiveness and technical fluidity.

## Colors
The palette is rooted in a "Deep Forest" dark mode, replacing standard greys with extremely desaturated greens to maintain thematic consistency. 

- **Primary Emerald (#10b981):** Used for critical actions, status indicators, and branding accents. It carries a subtle outer glow in high-emphasis states.
- **Surface Strategy:** Surfaces use a tiered "Container" approach where depth is indicated by slight shifts in green-tinted dark values rather than elevation shadows.
- **Functional Colors:** Text uses high-contrast off-whites (`#f1f2f0`) for readability, while secondary information uses a muted sage (`#c2c9c1`) to reduce visual noise.

## Typography
The typographic system balances the geometric, technical character of **Space Grotesk** for headlines with the clean, utilitarian legibility of **Inter** for data and prose.

- **Headlines:** Use Space Grotesk with tight letter-spacing for a modern, architectural look.
- **Labels:** Use Inter in uppercase with expanded letter-spacing for a "terminal" or "code" aesthetic, ideal for tags and technical metadata.
- **Readability:** Body text maintains a generous 1.6 line height to ensure complex technical descriptions remain approachable.

## Layout & Spacing
The system uses a **Fixed-Fluid Hybrid Grid**. Content is constrained to a 1200px container on desktop to maintain line-length integrity, while using fluid percentages for internal column behavior.

- **Vertical Rhythm:** A strict 8px base unit governs all padding and margins. Section gaps are aggressive (120px) to emphasize a premium, minimalist portfolio feel.
- **Grid:** A 12-column layout is standard. Project cards typically span 8 or 4 columns to create visual interest through asymmetrical balance.
- **Mobile Adaptivity:** Margins shrink to 16px, and 8-column spans reflow to full-width (12 columns equivalent).

## Elevation & Depth
Depth is achieved through **Glassmorphism** and **Tonal Layering** rather than traditional drop shadows.

- **Backdrop Blur:** Navigation bars and "Glass Cards" use an 80% opacity fill with a `blur(12px)` effect to suggest layers of information.
- **Borders as Depth:** Elements are defined by 1px "ghost borders" (`outline-variant` at 30% opacity) which catch the light like physical glass edges.
- **Glow Accents:** High-elevation elements (like the active status dot) use a `box-shadow` glow with the primary color to "radiate" importance in a dark environment.

## Shapes
The shape language is "Optimized Softness." It avoids the playfulness of fully rounded pills in favor of structured, professional corners.

- **Components:** Standard buttons and input fields use an 8px (`rounded-lg`) radius.
- **Large Containers:** Project cards and section containers use a 12px to 16px (`rounded-xl`) radius to soften the technical grid.
- **Circular Elements:** Profile imagery and status indicators use `rounded-full` to provide a organic counterpoint to the rigid geometric layout.

## Components
- **Buttons:** 
    - *Primary:* Solid Emerald background with dark text, no shadow except on hover where a slight glow appears.
    - *Secondary:* Ghost style with a 1px border and high-contrast text.
- **Glass Cards:** The signature component. Semi-transparent background, subtle border, and internal padding of 24px-32px. On hover, the border color shifts toward the primary emerald.
- **Tech Chips:** Small, low-contrast capsules used for stack indicators. Background is a slightly lighter shade of the surface, with text in the primary emerald color.
- **Input Fields:** Darker than the container background to suggest "recessed" depth. Focus state triggers a primary color border and a 1px ring.
- **Timeline:** A vertical 2px track with glowing nodes, representing the flow of experience and technical progression.