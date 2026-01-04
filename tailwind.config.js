/** @type {import('tailwindcss').Config} */
let colors = require("./tailwind.colors.js");

module.exports = {
    content: [
        "./app/**/*.{ts,tsx}",
        "./components/**/*.{ts,tsx}",
        "./app/(app)/**/*.{ts,tsx}",
        "./app/(steps)/**/*.{ts,tsx}",
    ],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            colors: require("./tailwind.colors.js"),
        },
    },
    plugins: [],
};

module.export;
