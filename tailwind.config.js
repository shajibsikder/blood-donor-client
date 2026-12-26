/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: { extend: { colors: { brand: "#B91C1C", ink: "#1F2937", cream: "#FAF7F2" } } },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [{ roktosetu: {
      primary: "#B91C1C", "primary-content": "#ffffff",
      secondary: "#7F1D1D", accent: "#DC2626", neutral: "#1F2937",
      "base-100": "#ffffff", "base-200": "#FAF7F2", "base-300": "#E7E0D6",
      "base-content": "#1F2937", info: "#2563EB", success: "#15803D",
      warning: "#D97706", error: "#B91C1C",
      "--rounded-box": "0.5rem", "--rounded-btn": "0.5rem", "--rounded-badge": "0.375rem",
    } }],
    darkTheme: false,
  },
};
