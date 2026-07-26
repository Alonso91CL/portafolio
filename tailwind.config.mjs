/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['selector', '[data-theme="dark"]'],
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'headline-xl': ['48px', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        'headline-xl-mobile': ['32px', { lineHeight: '1.1', fontWeight: '700' }],
        'headline-lg': ['32px', { lineHeight: '1.2', fontWeight: '600' }],
        'headline-md': ['24px', { lineHeight: '1.3', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '1.6', fontWeight: '400' }],
        'body-md': ['16px', { lineHeight: '1.6', fontWeight: '400' }],
        'label-sm': ['13px', { lineHeight: '1.2', letterSpacing: '0.05em', fontWeight: '500' }],
        'code-label': ['14px', { lineHeight: '1', letterSpacing: '0.05em', fontWeight: '500' }],
        caption: ['12px', { lineHeight: '1.4', fontWeight: '400' }],
      },
      colors: {
        bg: 'var(--color-bg)',
        fg: 'var(--color-fg)',
        primary: {
          DEFAULT: 'var(--color-primary)',
          fg: 'var(--color-primary-fg)',
          hover: 'var(--color-primary-hover)',
          container: 'var(--color-primary-container)',
          'container-fg': 'var(--color-primary-container-fg)',
        },
        muted: {
          DEFAULT: 'var(--color-muted)',
          fg: 'var(--color-muted-fg)',
        },
        border: 'var(--color-border)',
        card: {
          DEFAULT: 'var(--color-card)',
          fg: 'var(--color-card-fg)',
        },
        surface: {
          DEFAULT: 'var(--color-surface)',
          dim: 'var(--color-surface-dim)',
          container: 'var(--color-surface-container)',
          low: 'var(--color-surface-low)',
          variant: 'var(--color-surface-variant)',
        },
      },
      maxWidth: {
        container: '1280px',
        'container-dark': '1200px',
      },
      spacing: {
        base: '8px',
        gutter: '24px',
        'section-gap': '120px',
        'section-gap-light': '144px',
        'margin-desktop': '64px',
        'margin-mobile': '16px',
      },
      borderRadius: {
        sm: '0.25rem',
        DEFAULT: '0.5rem',
        md: '0.75rem',
        lg: '1rem',
        xl: '1.5rem',
      },
    },
  },
  plugins: [],
};
