/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#0A0A0A',
          surface: '#141414',
          elevated: '#1A1A1A',
        },
        border: {
          DEFAULT: '#262626',
          active: '#404040',
        },
        accent: {
          DEFAULT: '#635BFF',
          hover: '#7A73FF',
        },
        success: '#30D158',
        warning: '#FFD60A',
        error: '#FF453A',
        text: {
          primary: '#FAFAFA',
          secondary: '#A1A1A1',
          tertiary: '#666666',
        },
        chain: {
          ethereum: '#627EEA',
          base: '#0052FF',
          polygon: '#8247E5',
          near: '#00C1DE',
          solana: '#9945FF',
          stripe: '#635BFF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      fontSize: {
        'heading-xl': ['32px', { fontWeight: '700', letterSpacing: '-0.02em' }],
        'heading-l': ['24px', { fontWeight: '600', letterSpacing: '-0.01em' }],
        'heading-m': ['18px', { fontWeight: '600' }],
        'body': ['14px', { fontWeight: '400', lineHeight: '1.5' }],
        'caption': ['12px', { fontWeight: '400', lineHeight: '1.4' }],
      },
      borderRadius: {
        'card': '12px',
        'button': '8px',
        'badge': '6px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
        '3xl': '64px',
      },
    },
  },
  plugins: [],
};
