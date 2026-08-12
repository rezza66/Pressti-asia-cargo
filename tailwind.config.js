/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#0A192F', // Deep Navy
                    light: '#112240',
                    dark: '#020C1B',
                },
                secondary: {
                    DEFAULT: '#FFFFFF',
                },
                accent: {
                    DEFAULT: '#F59E0B', // Warm Orange / Gold
                    hover: '#D97706',
                },
                neutral: {
                    100: '#F3F4F6', // Light Gray
                    200: '#E5E7EB',
                    300: '#D1D5DB',
                    800: '#1F2937',
                    900: '#111827',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            boxShadow: {
                'card': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
                'card-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
            },
            borderRadius: {
                'xl': '1rem',
            }
        },
    },
    plugins: [],
}
