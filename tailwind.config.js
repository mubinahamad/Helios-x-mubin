/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: "#0a0a14",
        panel: "#11111f",
        panel2: "#15152a",
        line: "#23233f",
        ink: "#e7e6f5",
        dim: "#7b7a9c",
        violet: "#8b5cf6",
        magenta: "#e23bb8",
        cyan: "#33d9e8",
        warn: "#f0b429",
        danger: "#ef4f6e",
        ok: "#34d399",
      },
      fontFamily: {
        mono: [
          "JetBrains Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(139,92,246,0.25), 0 0 24px rgba(139,92,246,0.15)",
      },
    },
  },
  plugins: [],
};
