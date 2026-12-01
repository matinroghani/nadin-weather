import { ToggleButton, ToggleButtonGroup } from "@mui/material";

export type LanguageValue = "fa" | "en" | "de";
type LanguageOptionsProps = {
  value: LanguageValue;
  onChange: (value: LanguageValue) => void;
};

export default function LanguageOptions({
  value,
  onChange,
}: LanguageOptionsProps) {
  const handleChange = (
    _event: React.MouseEvent<HTMLElement>,
    newValue: LanguageValue | null,
  ) => {
    if (newValue !== null) {
      onChange(newValue);
    }
  };
  return (
    <ToggleButtonGroup
      value={value}
      exclusive
      fullWidth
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
      <ToggleButton value="fa">Fa</ToggleButton>

      <ToggleButton value="en">En</ToggleButton>

      <ToggleButton value="de">de</ToggleButton>
    </ToggleButtonGroup>
  );
}
