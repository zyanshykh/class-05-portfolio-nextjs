import type { Config } from "tailwindcss";

export default {
  content: ["./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#14213d",
        paper: "#f7f8fa",
        maroon: "#7a1f35",
        teal: "#0f6e66",
        marigold: "#f2b134",
      },
      fontFamily: {
        sans: ["'Figtree Variable'", "system-ui", "sans-serif"],
        display: ["'Bricolage Grotesque Variable'", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
