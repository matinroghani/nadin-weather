import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  type SelectChangeEvent,
} from "@mui/material";
import { useTranslation } from "react-i18next";

export default function LanguageSelector() {
  const { i18n, t } = useTranslation();

  const handleChange = (event: SelectChangeEvent) => {
    i18n.changeLanguage(event.target.value);
  };

  return (
    <FormControl variant="standard" fullWidth>
      <InputLabel id="language-select-lable">{t("language.label")}</InputLabel>

      <Select
        labelId="language-select-lable"
        id="language-select"
        value={i18n.resolvedLanguage ?? i18n.language}
        onChange={handleChange}
        label="language"
      >
        <MenuItem value="en">{t("language.english")}</MenuItem>
        <MenuItem value="fa">{t("language.persian")}</MenuItem>
        <MenuItem value="de">{t("language.german")}</MenuItem>
      </Select>
    </FormControl>
  );
}
