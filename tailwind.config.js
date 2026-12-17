/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.js"],
  theme: {
    extend: {
      colors: {
        midnight: {
          950: "#070d12",
          900: "#0b141b",
          800: "#12212b",
          700: "#1b3140"
        },
        parol: {
          gold: "#f5b700",
          warm: "#ffd166",
          amber: "#e88d2a",
          crimson: "#d63838",
          pine: "#1f5c47"
        },
        cream: {
          100: "#f7f1e3",
          200: "#dfd6c3",
          300: "#b5ab98"
        },
        gdg: {
          blue: "#4285f4",
          red: "#ea4335",
          yellow: "#fbbc05",
          green: "#34a853"
        }
      },
      fontFamily: {
        pixel: ['"Silkscreen"', "monospace"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "-apple-system", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"]
      }
    }
  },
  plugins: []
};
