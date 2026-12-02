
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

export default function LanguageSettings() {
  const { i18n } = useTranslation();

  useEffect(() => {
    const language = i18n.resolvedLanguage ?? "en";
    const direction = language === "fa" ? "rtl" : "ltr";

    document.documentElement.lang = language;
    document.documentElement.dir = direction;
  }, [i18n.resolvedLanguage]);

  return null;
}
