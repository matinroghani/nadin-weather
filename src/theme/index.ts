import { createTheme } from "@mui/material";
import { darkPalette, lightPalette } from "./palette";
import YekanBakh from "../assets/fonts/YekanBakhFaNum-Regular.otf";

type Direction = "ltr" | "rtl";

const getTheme = (direction: Direction) =>
  createTheme({
    direction,

    cssVariables: {
      colorSchemeSelector: "class",
    },
    colorSchemes: {
      light: {
        palette: lightPalette,
      },
      dark: {
        palette: darkPalette,
      },
    },
    typography: {
      fontFamily: '"Yekan Bakh", sans-serif',
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: `
       @font-face {
          font-family:"Yekan Bakh";
          font-style: normal;
          font-display: swap;
          font-weight: 400;
          src: url(${YekanBakh}) format('opentype');
        }
      `,
      },
    },
  });

export default getTheme;
