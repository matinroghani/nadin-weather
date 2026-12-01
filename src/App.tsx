import { BrowserRouter } from "react-router-dom";
import ThemeProvider from "./components/providers/ThemeProvider";
import AppRoutes from "./routes/AppRoutes";
import LanguageSettings from "./i18n/LanguageSettings";

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <LanguageSettings />
        <AppRoutes />
      </BrowserRouter>
    </ThemeProvider>
  );
}
