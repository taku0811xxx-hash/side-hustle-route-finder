/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // 紙のような暖かいクリーム背景と、カードに使う白〜淡いベージュの階調
        paper: {
          50: "#FFFFFF",
          100: "#FDF9F0",
          200: "#FAF3E6",
          300: "#F2E9D8",
          border: "#D1BD91",
          muted: "#AD9569",
        },
        // ルート(おすすめ副業)を表す3色。コーラル/セージ/スカイで親しみやすく、十分なコントラストを確保
        route: {
          amber: "#B85215",
          teal: "#267A54",
          violet: "#2C6296",
        },
        ui: {
          primary: "#3A2E1F",
          secondary: "#5A4A36",
          muted: "#71614A",
          faint: "#7A6B52",
          dim: "#8C7B61",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Hiragino Sans", "sans-serif"],
        display: ["var(--font-space-grotesk)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      backgroundImage: {
        "dot-grid":
          "radial-gradient(circle, rgba(58,46,31,0.06) 1px, transparent 1px)",
      },
      backgroundSize: {
        "dot-grid": "22px 22px",
      },
      boxShadow: {
        soft: "0 2px 10px rgba(58, 46, 31, 0.06)",
        card: "0 4px 16px rgba(58, 46, 31, 0.08)",
      },
    },
  },
  plugins: [],
};
