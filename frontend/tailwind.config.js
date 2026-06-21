/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Consolas", "monospace"]
      },
      boxShadow: {
        neon: "0 0 22px rgba(34, 211, 238, 0.22)",
        panel: "0 24px 90px rgba(0, 0, 0, 0.45)"
      },
      animation: {
        "pulse-glow": "pulseGlow 2.8s ease-in-out infinite",
        "float-in": "floatIn 280ms ease-out both",
        scan: "scan 6s linear infinite",
        typing: "typing 1.1s ease-in-out infinite"
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { opacity: "0.66", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.025)" }
        },
        floatIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" }
        },
        typing: {
          "0%, 80%, 100%": { transform: "translateY(0)", opacity: "0.45" },
          "40%": { transform: "translateY(-5px)", opacity: "1" }
        }
      }
    }
  },
  plugins: []
};
