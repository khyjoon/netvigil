/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App.tsx", 
    "./components/**/*.{js,jsx,ts,tsx}",
    "./index.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#06031aff',
        secondary: '#9e1616ff',
        light: {
          100: '#c9b9f1ff',
          200: '#929fc4ff',
          300: '#8197aaff'
        },
        dark: {
          100: '#3b356dff',
          200: '#2a2566ff',
          300: '#0d082cff'
        },
        accent: '#f58cf8ff'
      }
    },
  },
  plugins: [],
}