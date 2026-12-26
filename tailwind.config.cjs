// Brand palette. The class names (slate, cyan, amber) are Tailwind's; the values are ours.
const line = { 300: "#a9d6bf", 400: "#7fc4a3", 500: "#4ca57f", 600: "#2f7f5e", 700: "#1e5a42", 800: "#143f2f", 900: "#0c2a20", 950: "#071c15" };
const gold = { 300: "#f0d391", 400: "#e6bf66", 500: "#d6a63d", 600: "#c08f2c", 700: "#7a5a17", 800: "#4d390f", 900: "#30240b", 950: "#1d1607" };
const flame = { 300: "#ffb39e", 400: "#ff8260", 500: "#ff4b1f", 600: "#d93a12", 700: "#a82c0d", 800: "#6d1d09", 900: "#3f1207", 950: "#260b04" };
module.exports = {
  content: ["./public/index.html", "./public/js/*.js"],
  theme: { extend: {
    colors: { slate: { 50: "#f8f7f1", 100: "#f1efe5", 200: "#e2e2d6", 300: "#c6d0c6", 400: "#9fb1a6", 500: "#8a9f93", 600: "#4f695d", 700: "#28463b", 800: "#17352a", 900: "#0b261d", 950: "#061a13" }, white: "#f8f7f1", cyan: flame, amber: gold, emerald: line, purple: gold, sky: flame },
    fontSize: { xs: ["0.8125rem", "1.15rem"] },
    borderRadius: { lg: "4px", xl: "6px", "2xl": "8px", "3xl": "10px" },
    fontFamily: { display: ["Archivo", "sans-serif"], mono: ["Archivo", "sans-serif"], sans: ['"Instrument Sans"', "sans-serif"] }
  } }
};
