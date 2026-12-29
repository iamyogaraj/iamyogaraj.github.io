import type { Config } from "tailwindcss";

export default {
  content: ["./client/index.html", "./client/src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        stonebg: "#F6F5F0",
        carbon: "#0D1015",
        panel: "#151A22",
        navy: "#0F2A4A",
        terracotta: "#C94A29",
        alpine: "#1A6B5C",
        slateink: "#181E27",
        muted: "#555E6B",
        hairline: "#DDDAD1",
        // Tints of the signature colours, used for small text so contrast stays >= 4.5:1.
        "terracotta-ink": "#A93A1E",
        "terracotta-lit": "#E8775A",
        "alpine-lit": "#5BBCA6",
      },
      fontFamily: {
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "sans-serif"],
        mono: ['"IBM Plex Mono"', "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
