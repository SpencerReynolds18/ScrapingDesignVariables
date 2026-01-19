// Design system tokens extracted from Figma variables
export const designSystem = {
  colors: {
    primary: {
      DEFAULT: "#0078D4",
      pressed: "#005A9E",
      shade30: "#004578",
    },
    text: {
      primary: "#323130",
      secondary: "#605E5C",
      body: "#292827",
      label: "#323130",
      hyperlink: "#0078d4",
      error: "#A4262C",
      white: "#FFFFFF",
    },
    neutral: {
      white: "#FFFFFF",
      grey20: "#F3F2F1",
      grey90: "#A19F9D",
      grey110: "#8A8886",
      grey130: "#605E5C",
      grey160: "#323130",
      black: "#000000",
    },
    background: {
      rest: "#ffffff",
      header: "#0078D4",
      searchbox: "#b3d6f2",
    },
    border: {
      default: "#8A8886",
      transparent: "rgba(255,255,255,0)",
      checkbox: "#0078d4",
    },
  },
  typography: {
    fontFamily: {
      base: "Segoe UI",
    },
    fontSize: {
      xs: "12px",
      sm: "13px",
      base: "14px",
      md: "16px",
      lg: "24px",
    },
    lineHeight: {
      xs: "16px",
      sm: "18px",
      base: "20px",
      md: "22px",
      lg: "32px",
    },
    fontWeight: {
      regular: 400,
      semibold: 600,
    },
  },
  spacing: {
    cardGap: "8px",
    cardVertical: "12px",
    cardHorizontal: "12px",
  },
  borderRadius: {
    card: "4px",
    input: "2px",
  },
  shadows: {
    elevation04: "0px 2px 4px 0px rgba(0,0,0,0.14), 0px 0px 2px 0px rgba(0,0,0,0.12)",
    innerStroke: "inset 0px 1px 0px 0px rgba(204,204,204,0.8)",
  },
} as const;
