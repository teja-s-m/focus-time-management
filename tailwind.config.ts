import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--color-canvas)',
        surface: 'var(--color-surface)',
        sunken: 'var(--color-sunken)',
        primary: 'var(--color-primary)',
        'primary-press': 'var(--color-primary-press)',
        'primary-tint': 'var(--color-primary-tint)',
        accent: 'var(--color-accent)',
        success: 'var(--color-success)',
        ink: 'var(--color-ink)',
        'ink-2': 'var(--color-ink-2)',
        'ink-3': 'var(--color-ink-3)',
        line: 'var(--color-line)',
        'priority-high-fg': 'var(--color-priority-high-fg)',
        'priority-high-bg': 'var(--color-priority-high-bg)',
        'priority-mod-fg': 'var(--color-priority-mod-fg)',
        'priority-mod-bg': 'var(--color-priority-mod-bg)',
        'priority-low-fg': 'var(--color-priority-low-fg)',
        'priority-low-bg': 'var(--color-priority-low-bg)',
      },
      fontFamily: {
        sans: ['"Atkinson Hyperlegible Next"', 'sans-serif'],
      },
      fontSize: {
        display: ['32px', { lineHeight: '1.1', fontWeight: '700', letterSpacing: '-0.02em' }],
        title: ['22px', { lineHeight: '1.2', fontWeight: '600', letterSpacing: '-0.01em' }],
        body: ['16px', { lineHeight: '1.5', fontWeight: '500' }],
        caption: ['13px', { lineHeight: '1.35', fontWeight: '500' }],
        chip: ['12px', { lineHeight: '1.2', fontWeight: '600', letterSpacing: '0.01em' }],
        'section-label': ['13px', { lineHeight: '1.3', fontWeight: '600', letterSpacing: '0.08em' }],
        'nav-label': ['11px', { lineHeight: '1.15', fontWeight: '600' }],
      },
      borderRadius: {
        input: '12px',
        button: '14px',
        card: '16px',
        chip: '20px',
        sheet: '24px',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(20,24,22,.06)',
        md: '0 4px 12px rgba(20,24,22,.08)',
        sheet: '0 -8px 24px rgba(20,24,22,.10)',
        device: '0 24px 64px rgba(20,24,22,.16)',
      },
      spacing: {
        safe: 'env(safe-area-inset-bottom, 0px)',
      },
    },
  },
  plugins: [],
} satisfies Config
