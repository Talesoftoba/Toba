import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
        card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
        brand: {
          bg: "#eef2ed",
          sage: "#dfe9e2",
          ink: "#13211d",
          lime: "#d9f477",
          sky: "#b9d9ed",
          coral: "#e8b19b",
          forest: "#101b18",
          hero: "#1b2f27",
          mist: "#f4f6f1",
          pink: "#e11d62",
          blush: "#f8eef0",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      keyframes: {
        spotlight: {
          "0%": { opacity: "0", transform: "translate(-72%, -62%) scale(0.5)" },
          "100%": { opacity: "1", transform: "translate(-50%, -40%) scale(1)" },
        },
        "marquee-up": {
          from: { transform: "translateY(0)" },
          to: { transform: "translateY(-50%)" },
        },
        "marquee-down": {
          from: { transform: "translateY(-50%)" },
          to: { transform: "translateY(0)" },
        },
        shine: {
          "0%": { backgroundPosition: "150% 0" },
          "100%": { backgroundPosition: "-50% 0" },
        },
        "meteor-effect": {
          "0%": { transform: "rotate(215deg) translateX(0)", opacity: "1" },
          "70%": { opacity: "1" },
          "100%": { transform: "rotate(215deg) translateX(-500px)", opacity: "0" },
        },
        "tag-float": {
          "0%, 100%": { transform: "rotate(-4deg) translateY(0)" },
          "50%": { transform: "rotate(-4deg) translateY(-6px)" },
        },
        "glow-drift": {
          from: { transform: "translate3d(0,0,0) scale(1)" },
          to: { transform: "translate3d(-40px,30px,0) scale(1.15)" },
        },
      },
      animation: {
        spotlight: "spotlight 2s ease 0.75s 1 forwards",
        "marquee-up": "marquee-up 80s linear infinite",
        "marquee-down": "marquee-down 90s linear infinite",
        shine: "shine 3.5s linear infinite",
        "meteor-effect": "meteor-effect 5s linear infinite",
        "tag-float": "tag-float 5s ease-in-out infinite",
        "glow-drift": "glow-drift 10s ease-in-out infinite alternate",
        "glow-drift-reverse": "glow-drift 13s ease-in-out infinite alternate-reverse",
      },
    },
  },
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  plugins: [require("tailwindcss-animate")],
};

export default config;
