// tailwind.config.js  (save in the ROOT of my-site, not inside src)
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          500: "#D4AF37",
          600: "#B8962E",
        },
      },
    },
  },
  plugins: [],
};