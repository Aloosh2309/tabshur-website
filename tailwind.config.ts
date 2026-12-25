import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        chalk: {
          red: "#B82132",
          clay: "#D2665A",
          peach: "#F2B28C",
          blush: "#F6DED8",
          paper: "#FDF9F7",
          ink: "#231F20",
          board: "#17352B",
        },
      },
      fontFamily: {
        display: ["var(--font-camel)", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      borderRadius: { stick: "999px" },
    },
  },
  plugins: [],
};
export default config;
