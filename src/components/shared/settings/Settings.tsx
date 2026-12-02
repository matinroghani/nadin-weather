import {
  Box,
  Divider,
  IconButton,
  Popover,
  Typography,
  useColorScheme,
} from "@mui/material";
import { useState, type MouseEvent } from "react";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import { useTranslation } from "react-i18next";

import LanguageOptions, { type LanguageValue } from "./LanguageOptions";
import ThemeOptions, { type ThemeMode } from "./ThemeOptions";
import useAuth from "../../../features/auth/hooks/useAuth";
import MainButton from "../../ui/Button";

export default function Settings() {
  const { i18n, t } = useTranslation();
  const { mode, setMode } = useColorScheme();
  const { logout } = useAuth();

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const isOpen = Boolean(anchorEl);

  const language = i18n.resolvedLanguage ?? i18n.language;

  const currentLanguage: LanguageValue =
    language === "fa" || language === "de" ? language : "en";

  const currentMode: ThemeMode = mode === "dark" ? "dark" : "light";

  const handleOpen = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLanguageChange = (newLanguage: LanguageValue) => {
    void i18n.changeLanguage(newLanguage);
  };

  const handleThemeChange = (mode: ThemeMode) => {
    setMode(mode);
  };

  return (
    <>
      <IconButton
        aria-label={t("settings.label")}
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-controls={isOpen ? "settings-popover" : undefined}
        onClick={handleOpen}
        sx={{
          alignSelf: "stretch",
          aspectRatio: "1",
          border: 1,
          borderColor: isOpen ? "primary.main" : "divider",
          color: isOpen ? "primary.main" : "",
          bgcolor: "transparent",
          borderRadius: 2,
          p: "0px 12px",
        }}
      >
        <SettingsOutlinedIcon />
      </IconButton>

      <Popover
        id="settings-popover"
        open={isOpen}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        slotProps={{
          paper: {
            sx: {
              mt: 1,
              borderRadius: 3,
              overflow: "hidden",
              overflowY: "auto",
              maxHeight: "80vh",
            },
          },
        }}
      >
        <Box
          sx={{
            width: "min(calc(100vw - 32px), 20rem)",
            p: 2,
          }}
        >
          <Typography variant="subtitle1">{t("settings.theme")}</Typography>

          <ThemeOptions value={currentMode} onChange={handleThemeChange} />

          <Divider sx={{ my: 2 }} />

          <Typography
            sx={{
              mt: 2,
            }}
            variant="subtitle1"
          >
            {t("language.label")}
          </Typography>

          <LanguageOptions
            value={currentLanguage}
            onChange={handleLanguageChange}
          />
          <Divider sx={{ my: 2 }} />

          <MainButton
            fullWidth
            startIcon={<LogoutOutlinedIcon />}
            variant="text"
            color="inherit"
            onClick={logout}
            sx={{ textTransform: "none", justifyContent: "flex-start", fontSize:"16px" }}
          >
            {t("settings.logout")}
          </MainButton>
        </Box>
      </Popover>
    </>
  );
}