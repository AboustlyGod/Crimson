import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                "sym-dark": "#1a1a1a",
                "sym-charcoal": "#242424",
                "sym-cream": "#f5f5f1",
                "sym-gold": "#c5a059",
                "sym-olive": "#6b705c",
            },
            fontFamily: {
                serif: ["var(--font-playfair)", "serif"],
                altSerif: ["var(--font-cormorant)", "serif"],
                sans: ["var(--font-inter)", "sans-serif"],
                neva: ["Neva", "serif"],
            },
            backgroundImage: {
                grain:
                    "url('https://cdnjs.cloudflare.com/ajax/libs/svg-patterns/1.0.0/patterns/grain.svg')",
            },
            animation: {
                shine: "shine 4s ease-in-out infinite",
                float: "float 6s ease-in-out infinite",
                "spin-slow": "spin 3s linear infinite",
            },
            keyframes: {
                shine: {
                    "0%": { left: "-100%" },
                    "20%": { left: "100%" },
                    "100%": { left: "100%" },
                },
                float: {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(-10px)" },
                },
            },
        },
    },
    plugins: [],
};

export default config;
