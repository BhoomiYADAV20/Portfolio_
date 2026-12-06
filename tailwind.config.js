/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'baby-pink': 'var(--baby)', blush: 'var(--blush)', petal: 'var(--petal)',
        'rose-mist': 'var(--rose-mist)', bubblegum: 'var(--bubblegum)', rose: 'var(--rose)',
        peach: 'var(--peach)', lavender: 'var(--lavender)', violet: 'var(--violet)',
        mint: 'var(--mint)', ink: 'var(--ink)', plum: 'var(--plum)', mauve: 'var(--mauve)',
        ivory: 'var(--blush)', cream: 'var(--petal)', cherry: 'var(--ink)', charcoal: 'var(--plum)',
        'charcoal-muted': 'var(--mauve)', raspberry: 'var(--rose)', coral: 'var(--peach)',
        burgundy: 'var(--plum-panel)',
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
        serif: ['Bricolage Grotesque', 'Georgia', 'serif'],
      },
      transitionTimingFunction: { editorial: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
};

