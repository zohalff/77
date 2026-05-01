import { createTheme } from "@mui/material/styles";

const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,

      primary: {
        main: "#7c3aed",
      },

      secondary: {
        main: "#2563eb",
      },

      background: {
        default:
          mode === "dark" ? "#0b1220" : "#eef2ff",
        paper:
          mode === "dark" ? "#111827" : "#ffffff",
      },

      text: {
        primary: mode === "dark" ? "#ffffff" : "#0f172a",
      },
    },

    shape: {
      borderRadius: 18,
    },

    typography: {
      fontFamily: "Arial",
    },
  });

export default getTheme;