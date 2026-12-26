// Light brand theme. Older page parts use dark-theme class names (text-white, bg-slate-900 ...), so the scale is
// turned round here: "white" is navy text, high slate numbers are light surfaces, "cyan" is the brand red.
// For real white use "snow".
const red = { 300: "#c40526", 400: "#c40526", 500: "#e2062c", 600: "#c40526", 700: "#f3b6c1", 800: "#f7ced6", 900: "#fdeef1", 950: "#fdeef1" };
const gold = { 300: "#7a5200", 400: "#7a5200", 500: "#c8920f", 600: "#7a5200", 700: "#e6cf96", 800: "#efdfb6", 900: "#fbf5e4", 950: "#fbf5e4" };
const green = { 300: "#0a6b42", 400: "#0a6b42", 500: "#12905b", 600: "#0a6b42", 700: "#a9d9c3", 800: "#cbe8db", 900: "#ecf7f2", 950: "#ecf7f2" };
module.exports = {
  content: ["./public/index.html", "./public/js/*.js"],
  theme: { extend: {
    colors: { snow: "#ffffff", white: "#0a1a3c", slate: { 50: "#0a1a3c", 100: "#0a1a3c", 200: "#1d2c4b", 300: "#33415c", 400: "#525f78", 500: "#5a677f", 600: "#9aa5b8", 700: "#d3dae6", 800: "#e6eaf1", 900: "#ffffff", 950: "#f4f6fa" }, cyan: red, red, sky: red, amber: gold, purple: gold, emerald: green },
    fontSize: { xs: ["0.8125rem", "1.15rem"] },
    borderRadius: { lg: "6px", xl: "8px", "2xl": "10px", "3xl": "12px" },
    boxShadow: { md: "none", lg: "none", xl: "none", "2xl": "0 18px 50px -12px rgba(10,26,60,.35)" },
    fontFamily: { display: ["Sora", "sans-serif"], mono: ['"Libre Franklin"', "sans-serif"], sans: ['"Libre Franklin"', "sans-serif"] }
  } }
};
