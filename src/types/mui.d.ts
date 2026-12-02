import "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    layouts: {
      main: string;
    };
  }

  interface PaletteOptions {
    layouts?: {
      main?: string;
    };
  }
}