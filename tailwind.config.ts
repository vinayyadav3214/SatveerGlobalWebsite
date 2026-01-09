import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#0F172A', // Slate 900
                    foreground: '#F8FAFC',
                },
                secondary: {
                    DEFAULT: '#334155', // Slate 700
                    foreground: '#F8FAFC',
                },
                accent: {
                    DEFAULT: '#0EA5E9', // Sky 500
                    foreground: '#0F172A',
                },
                background: '#FFFFFF',
                foreground: '#0F172A',
                muted: '#F1F5F9', // Slate 100
                border: '#E2E8F0', // Slate 200
            },
            fontFamily: {
                sans: ['var(--font-inter)', 'sans-serif'],
            },
            container: {
                center: true,
                padding: '1.5rem',
                screens: {
                    '2xl': '1280px',
                }
            }
        },
    },
    plugins: [],
};
export default config;
