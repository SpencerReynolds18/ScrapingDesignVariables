/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "#8A8886",
        input: "#8A8886",
        ring: "#0078D4",
        background: "#FFFFFF",
        foreground: "#323130",
        primary: {
          DEFAULT: "#0078D4",
          foreground: "#FFFFFF",
          pressed: "#005A9E",
        },
        secondary: {
          DEFAULT: "#605E5C",
          foreground: "#323130",
        },
        destructive: {
          DEFAULT: "#A4262C",
          foreground: "#FFFFFF",
        },
        muted: {
          DEFAULT: "#F3F2F1",
          foreground: "#A19F9D",
        },
        accent: {
          DEFAULT: "#F3F2F1",
          foreground: "#323130",
        },
        popover: {
          DEFAULT: "#FFFFFF",
          foreground: "#323130",
        },
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#242424",
        },
      },
      borderRadius: {
        lg: "4px",
        md: "2px",
        sm: "2px",
      },
      fontFamily: {
        sans: ['"Segoe UI"', 'sans-serif'],
      },
      fontSize: {
        'xs': ['12px', { lineHeight: '16px' }],
        'sm': ['13px', { lineHeight: '18px' }],
        'base': ['14px', { lineHeight: '20px' }],
        'lg': ['16px', { lineHeight: '22px' }],
        'xl': ['24px', { lineHeight: '32px' }],
      },
      fontWeight: {
        regular: '400',
        semibold: '600',
      },
      boxShadow: {
        'elevation-04': '0px 2px 4px 0px rgba(0,0,0,0.14), 0px 0px 2px 0px rgba(0,0,0,0.12)',
        'inner-stroke': 'inset 0px 1px 0px 0px rgba(204,204,204,0.8)',
      },
      spacing: {
        'card-gap': '8px',
        'card-vertical': '12px',
        'card-horizontal': '12px',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
