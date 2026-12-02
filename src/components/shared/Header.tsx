import { AppBar, Toolbar, Box, Typography } from "@mui/material";

import logo from "../../assets/images/appPage/app-logo.svg";
import LocationSelector from "../../features/dashboard/components/LocationSelector";
import { useTranslation } from "react-i18next";
import Settings from "./settings/Settings";
import MainImage from "../ui/Image";

export default function Header() {
  const { t } = useTranslation();

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        background: "var(--mui-palette-layouts-main)",
        color: "text.primary",
        boxShadow: "0px 4px 10px 0px #00000026",
      }}
    >
      <Toolbar
        disableGutters
        sx={{
          p: 2,
          direction: "ltr",
          justifyContent: "space-between",
        }}
      >
        {/* Application Logo */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <MainImage
            src={logo}
            alt="Application Logo"
            sx={{
              width: 60,
              height: 60,
              objectFit: "contain",
            }}
            isAnimated={false}
          />

          <Typography variant="subtitle1">{t("header.title")}</Typography>
        </Box>
        {/* User Actions */}
        <Box
          sx={{
            display: "flex",
            alignItems: "stretch",
            gap: 1.5,
            width: { xs: "45%", sm: "25%" },
          }}
        >
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <LocationSelector />
          </Box>

          <Settings />
        </Box>
      </Toolbar>
    </AppBar>
  );
}
