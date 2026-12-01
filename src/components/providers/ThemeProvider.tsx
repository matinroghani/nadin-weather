
import { useMemo, type ReactNode } from "react";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import rtlPlugin from "stylis-plugin-rtl";
import { prefixer } from "stylis";

import {
  ThemeProvider as MuiThemeProvider,
} from "@mui/material/styles";
import { CssBaseline } from "@mui/material";

import { useTranslation } from "react-i18next";
import getTheme from "../../theme";

type ThemeProviderProps = {
  children: ReactNode;
};

export default function ThemeProvider({
  children,
}: ThemeProviderProps) {
  const { i18n } = useTranslation();

  const direction = i18n.dir(
    i18n.resolvedLanguage ?? i18n.language
  );

  const theme = useMemo(
    () => getTheme(direction),
    [direction]
  );

  const cache = useMemo(
    () =>
      createCache({
        key: direction === "rtl" ? "muirtl" : "mui",
        stylisPlugins:
          direction === "rtl" ? [prefixer, rtlPlugin] : undefined,
      }),
    [direction]
  );

  return (
    <CacheProvider value={cache}>
      <MuiThemeProvider
        theme={theme}
        defaultMode="light"
        disableTransitionOnChange
      >
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </CacheProvider>
  );
}
