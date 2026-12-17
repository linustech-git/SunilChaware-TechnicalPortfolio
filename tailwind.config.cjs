/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        ink: "#2B2B30",
        gold: "#B8780A",
        cream: "#F5F2EB",
        yellow: {
          300: "#F4A900",
          400: "#F4A900",
          500: "#E09B00",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        glass: "0 10px 40px -24px rgba(34, 211, 238, 0.25)",
      },
      backgroundImage: {
        "dot-matrix":
          "radial-gradient(circle at 1px 1px, rgba(244,244,245,0.09) 1px, transparent 0)",
      },
      backgroundSize: {
        dots: "28px 28px",
      },
    },
  },
  plugins: [],
};
