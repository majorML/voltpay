/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#07080A',
          surface: '#101114',
          elevated: '#17191E',
        },
        border: {
          DEFAULT: '#22242A',
          active: '#363942',
        },
        accent: {
          DEFAULT: '#00D68F',
          hover: '#1AE5A0',
          muted: 'rgba(0, 214, 143, 0.12)',
        },
        success: '#00D68F',
        warning: '#F5A623',
        error: '#FF4D4F',
        text: {
          primary: '#F4F4F6',
          secondary: '#9CA3AF',
          tertiary: '#5C6270',
        },
        chain: {
          ethereum: '#627EEA',
          base: '#0052FF',
          polygon: '#A78BFA',
          near: '#00EC97',
          solana: '#14F195',
          stripe: '#F4F4F6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      fontSize: {
        'heading-xl': ['44px', { fontWeight: '700', letterSpacing: '-0.03em', lineHeight: '1.08' }],
        'heading-l': ['26px', { fontWeight: '600', letterSpacing: '-0.02em' }],
        'heading-m': ['18px', { fontWeight: '600', letterSpacing: '-0.01em' }],
        'body': ['14px', { fontWeight: '400', lineHeight: '1.55' }],
        'caption': ['12px', { fontWeight: '400', lineHeight: '1.4' }],
      },
      borderRadius: {
        'card': '12px',
        'button': '8px',
        'badge': '6px',
      },
    },
  },
  plugins: [],
};
