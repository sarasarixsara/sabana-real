/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './pages/**/*.{js,ts,jsx,tsx}',
        './components/**/*.{js,ts,jsx,tsx}',
        './app/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                colorDark: 'var(--dark)',
                primary: 'var(--primary)',
                background: 'var(--background)',
                colorLight: 'var(--light)',
            },
            fontFamily: {
                sans: ['Montserrat', 'sans-serif'],
                primary: ['Montserrat', 'sans-serif'],
                fancy: ['Playfair', 'serif'],
            },
        },
    },
    plugins: [],
};


