import type { Config } from 'tailwindcss';

/**
 * Card Oracle design tokens (from the provided Stitch design system).
 * Components reference tokens only — no raw hex in JSX.
 */
const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#10131a',
        surface: '#10131a',
        'surface-dim': '#10131a',
        'surface-container-lowest': '#0b0e14',
        'surface-container-low': '#191c22',
        'surface-container': '#1d2026',
        'surface-container-high': '#272a31',
        'surface-container-highest': '#32353c',
        'surface-bright': '#363940',
        'surface-variant': '#32353c',

        primary: '#4edea3',
        'primary-fixed': '#6ffbbe',
        'primary-fixed-dim': '#4edea3',
        'primary-container': '#10b981',
        'on-primary': '#003824',
        'on-primary-container': '#00422b',

        secondary: '#ffb95f',
        'secondary-container': '#ee9800',
        'on-secondary': '#472a00',

        tertiary: '#ffb3ad',
        error: '#ffb4ab',
        'error-container': '#93000a',

        'on-surface': '#e1e2eb',
        'on-surface-variant': '#bbcabf',
        'on-background': '#10131a',
        outline: '#86948a',
        'outline-variant': '#3c4a42',

        // Card face suit colours
        'suit-red': '#e0473f',
        'suit-black': '#161a22',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        'data-label': ['14px', { lineHeight: '16px', letterSpacing: '0.05em', fontWeight: '700' }],
        'data-value': ['18px', { lineHeight: '24px', fontWeight: '400' }],
        'headline-sm': ['20px', { lineHeight: '28px', fontWeight: '600' }],
        'headline-md': ['24px', { lineHeight: '32px', fontWeight: '700' }],
        'display-lg': ['48px', { lineHeight: '56px', letterSpacing: '-0.02em', fontWeight: '800' }],
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        lg: '0.5rem',
        xl: '0.75rem',
        '2xl': '1rem',
        full: '9999px',
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
        'margin-mobile': '16px',
      },
      boxShadow: {
        'glow-emerald': '0 0 20px rgba(78,222,163,0.35)',
        'glow-emerald-lg': '0 0 30px rgba(16,185,129,0.45)',
        'glow-amber': '0 0 12px rgba(255,185,95,0.55)',
        card: '0 18px 40px -12px rgba(0,0,0,0.7)',
        chip: '0 6px 14px -4px rgba(0,0,0,0.6)',
      },
      keyframes: {
        'deal-in': {
          '0%': { opacity: '0', transform: 'translateY(-16px) scale(0.94)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'pulse-emerald': {
          '0%,100%': { opacity: '0.85' },
          '50%': { opacity: '1', transform: 'scale(1.02)' },
        },
        'result-pop': {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '60%': { transform: 'scale(1.06)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'chip-drop': {
          '0%': { transform: 'translateY(-10px) scale(0.8)', opacity: '0' },
          '100%': { transform: 'translateY(0) scale(1)', opacity: '1' },
        },
        'win-ring': {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(78,222,163,0.5)' },
          '50%': { boxShadow: '0 0 0 4px rgba(78,222,163,0.15)' },
        },
      },
      animation: {
        'deal-in': 'deal-in 360ms cubic-bezier(0.2,0.8,0.2,1) both',
        'pulse-emerald': 'pulse-emerald 2s ease-in-out infinite',
        'result-pop': 'result-pop 320ms cubic-bezier(0.2,0.8,0.2,1) both',
        'chip-drop': 'chip-drop 160ms ease-out both',
        'win-ring': 'win-ring 1.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
