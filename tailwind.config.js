/** @type {import('tailwindcss').Config} */
module.exports = {
  // NativeWind v5 preset (Tailwind CSS v4 uyumlu)
  presets: [require("nativewind/preset")],
  
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  
  theme: {
    extend: {
      // Custom font families
      fontFamily: {
        'alfa-slab-one': ['AlfaSlabOne'],
      },
    },
  },
  
  plugins: [],
}
