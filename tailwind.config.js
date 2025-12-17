import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    darkMode: 'class',

    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'DM Sans', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                // Horizon UI Brand Colors
                brand: {
                    50: '#E9E3FF',
                    100: '#C0B8FE',
                    200: '#A195FD',
                    300: '#8171FC',
                    400: '#7551FF',
                    500: '#422AFB',
                    600: '#3311DB',
                    700: '#2111A5',
                    800: '#190793',
                    900: '#11047A',
                },
                // Navy/Dark colors
                navy: {
                    50: '#E7E9EF',
                    100: '#C4C7CE',
                    200: '#A1A5AD',
                    300: '#7E838C',
                    400: '#5B616B',
                    500: '#313949',
                    600: '#282F3B',
                    700: '#1F252D',
                    800: '#161B1F',
                    900: '#0B0F12',
                },
                // Secondary Blue
                secondary: {
                    100: '#EEF4FF',
                    200: '#D7E3FF',
                    300: '#A3BFFA',
                    400: '#7F9CF5',
                    500: '#667EEA',
                    600: '#4C51BF',
                },
            },
            boxShadow: {
                'horizon': '14px 17px 40px 4px rgba(112, 144, 176, 0.08)',
                'horizon-dark': '14px 17px 40px 4px rgba(0, 0, 0, 0.4)',
            },
            borderRadius: {
                'horizon': '20px',
            },
        },
    },

    plugins: [forms],
};
