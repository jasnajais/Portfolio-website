/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'night-owl': {
                    'bg': '#011627',
                    'bg-darker': '#01111d',
                    'text': '#d6deeb',
                    'text-muted': '#637777',
                    'cyan': '#7fdbca',
                    'blue': '#82aaff',
                    'purple': '#c792ea',
                    'pink': '#ff2c83',
                    'orange': '#f78c6c',
                    'yellow': '#ecc48d',
                    'green': '#addb67',
                    'red': '#ef5350',
                }
            },
            fontFamily: {
                'pixel': ['"Press Start 2P"', 'cursive'],
                'code': ['"Fira Code"', 'monospace'],
                'sans': ['Inter', 'system-ui', 'sans-serif'],
            },
            boxShadow: {
                'brutal': '4px 4px 0px 0px rgba(0, 0, 0, 1)',
                'brutal-lg': '8px 8px 0px 0px rgba(0, 0, 0, 1)',
                'brutal-sm': '2px 2px 0px 0px rgba(0, 0, 0, 1)',
            },
            borderWidth: {
                '3': '3px',
                '5': '5px',
            },
            animation: {
                'glitch': 'glitch 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite',
                'scanline': 'scanline 8s linear infinite',
                'pixel-float': 'pixel-float 3s ease-in-out infinite',
                'blink': 'blink 1s step-end infinite',
            },
            keyframes: {
                glitch: {
                    '0%, 100%': { transform: 'translate(0)' },
                    '20%': { transform: 'translate(-2px, 2px)' },
                    '40%': { transform: 'translate(-2px, -2px)' },
                    '60%': { transform: 'translate(2px, 2px)' },
                    '80%': { transform: 'translate(2px, -2px)' },
                },
                scanline: {
                    '0%': { transform: 'translateY(-100%)' },
                    '100%': { transform: 'translateY(100%)' },
                },
                'pixel-float': {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                blink: {
                    '0%, 50%': { opacity: '1' },
                    '51%, 100%': { opacity: '0' },
                },
            },
        },
    },
    plugins: [],
}
