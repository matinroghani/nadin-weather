import { ToggleButton, ToggleButtonGroup } from "@mui/material";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import { useTranslation } from "react-i18next";

export type ThemeMode = "light" | "dark";

type ThemeOptionsProps = {
  value: ThemeMode;
  onChange: (value: ThemeMode) => void;
};

export default function ThemeOptions({ value, onChange }: ThemeOptionsProps) {
  const { t } = useTranslation();

  const handleChange = (
    _event: React.MouseEvent<HTMLElement>,
    newValue: ThemeMode | null,
  ) => {
    if (newValue !== null) {
      onChange(newValue);
    }
  };
  return (
    <ToggleButtonGroup
      exclusive
      fullWidth
      value={value}
      onChange={handleChange}
      sx={{
        "& .MuiToggleButton-root": {
          flex: 1,
          textTransform: "none",
          borderColor: "divider",
          borderWidth: 2,
          color: "text.secondary",
          padding: "4px 20px",
          fontSize: "17px",
          gap: 1,
        },

        "& .MuiToggleButton-root.Mui-selected": {
          color: "primary.main",
          borderColor: "primary.main",
          bgcolor: "transparent",
        },

        "& .MuiToggleButton-root.Mui-selected:hover": {
          bgcolor: "transparent",
        },
      }}
    >
      <ToggleButton value="light">
        <LightModeOutlinedIcon sx={{ fontSize: "20px" }} />
        {t("theme.light")}
      </ToggleButton>

      <ToggleButton value="dark">
        <DarkModeOutlinedIcon sx={{ fontSize: "20px" }} />
        {t("theme.dark")}
      </ToggleButton>
    </ToggleButtonGroup>
  );
}