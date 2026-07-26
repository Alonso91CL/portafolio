---
name: Emerald Cyber-Portfolio
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#3c4a42'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#6c7a71'
  outline-variant: '#bbcabf'
  surface-tint: '#006c49'
  primary: '#006c49'
  on-primary: '#ffffff'
  primary-container: '#10b981'
  on-primary-container: '#00422b'
  inverse-primary: '#4edea3'
  secondary: '#2b6954'
  on-secondary: '#ffffff'
  secondary-container: '#adedd3'
  on-secondary-container: '#306d58'
  tertiary: '#a43a3a'
  on-tertiary: '#ffffff'
  tertiary-container: '#fc7c78'
  on-tertiary-container: '#711419'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#6ffbbe'
  primary-fixed-dim: '#4edea3'
  on-primary-fixed: '#002113'
  on-primary-fixed-variant: '#005236'
  secondary-fixed: '#b0f0d6'
  secondary-fixed-dim: '#95d3ba'
  on-secondary-fixed: '#002117'
  on-secondary-fixed-variant: '#0b513d'
  tertiary-fixed: '#ffdad7'
  tertiary-fixed-dim: '#ffb3af'
  on-tertiary-fixed: '#410005'
  on-tertiary-fixed-variant: '#842225'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  headline-xl:
    fontFamily: Space Grotesk
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Space Grotesk
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.1'
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Space Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Space Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
---

## Brand & Style
The design system establishes a high-performance, technical aesthetic for developers and digital creators. It blends **Minimalism** with subtle **Cyberpunk** influences, moving away from typical dark-themed tech portfolios toward a "Clean Tech" or "Solar-Punk" light aesthetic. 

The UI should feel surgical, precise, and airy. By utilizing vast whitespace and structured geometric arrangements, it emphasizes clarity and technical proficiency. The emotional response is one of organized innovation—trustworthy yet forward-looking.

## Colors
The palette is centered around "Emerald Precision." 

- **Primary Emerald (#10B981):** Used exclusively for interactive elements, progress indicators, and focal highlights. 
- **Surface Palette:** The background utilizes an off-white (#F9FAFB) to reduce eye strain compared to pure white, with layers defined by very light grays (#F3F4F6, #E5E7EB).
- **Typography:** To maintain AA compliance and high legibility, the primary text uses a deep forest green-black (#064E3B). Secondary text uses charcoal (#374151) to create clear hierarchy without sacrificing readability.

## Typography
This design system relies on the technical, geometric character of **Space Grotesk** for all major headings and body copy. Its unique terminals provide a "coded" feel while remaining highly legible in a light environment. 

**JetBrains Mono** is introduced as a secondary label font for metadata, tags, and small technical callouts to reinforce the developer-centric narrative. Headlines should use tighter letter-spacing to feel "locked-in" and impactful.

## Layout & Spacing
The layout follows a strict **12-column fluid grid** for desktop and a **4-column grid** for mobile. A rigorous 8px spatial system governs all padding and margins.

- **Desktop:** Large horizontal margins (64px+) allow the content to breathe, centering the focus on the portfolio work.
- **Rhythm:** Vertical spacing between sections should be aggressive (128px - 160px) to maintain the minimalist "gallery" feel.
- **Alignment:** Technical data points and labels should align to the grid edges to create a sense of architectural stability.

## Elevation & Depth
Depth is achieved through **Tonal Layering** and **Low-Contrast Outlines** rather than heavy shadows.

- **Level 0 (Background):** #F9FAFB.
- **Level 1 (Cards/Containers):** Pure White (#FFFFFF) with a 1px border of #E5E7EB. 
- **Interactive State:** Elements should not lift with shadows; instead, use a subtle 1px "Emerald" border (#10B981) or a slight shift in background tint to #F0FDFA on hover.
- **Overlay/Modals:** Use a heavy backdrop blur (20px) with a semi-transparent white wash to maintain the "Glassmorphism" tech-feel without the dark-mode aesthetic.

## Shapes
Following the **ROUND_EIGHT** philosophy, the standard corner radius for this design system is 8px (0.5rem). This provides a balanced look—modern and approachable, yet structurally firm.

- **Small Components:** Checkboxes and small tags use a 4px radius.
- **Standard UI:** Buttons, Input fields, and Cards use the 8px base radius.
- **Container Sections:** Large featured image blocks or hero sections may use a 16px (1rem) radius to soften the composition.

## Components
- **Buttons:** Primary buttons feature a solid Emerald (#10B981) fill with white text. Secondary buttons use a transparent background with a 1px border in #D1D5DB and #064E3B text. Hover states involve a slight darkening of the emerald or a background fill for the ghost variant.
- **Input Fields:** Use a subtle #F3F4F6 background with an 8px radius. On focus, the border transitions to #10B981 with a 2px thickness.
- **Chips/Tags:** Small, JetBrains Mono labels with a light emerald tint (#D1FAE5) and deep green text (#064E3B). No borders.
- **Cards:** White background, 8px radius, 1px border (#E5E7EB). On hover, the border color changes to the primary emerald.
- **Lists:** Clean dividers using 1px #F3F4F6. Bullet points are replaced with small emerald squares to maintain the geometric theme.
- **Data Visualizations:** Use the Primary Emerald for active data and a light silver (#E5E7EB) for inactive/background tracks.