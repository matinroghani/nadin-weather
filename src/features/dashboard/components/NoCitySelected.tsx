import { Card, CardContent, Stack, Typography } from "@mui/material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import { useTranslation } from "react-i18next";

export default function NoCitySelected() {
  const { t } = useTranslation();

  return (
    <Card
      component="section"
      elevation={0}
      sx={{
        width: "100%",
        minHeight: 280,
        display: "grid",
        placeItems: "center",
        bgcolor: "dashboard.200",
        borderRadius: 4,
        boxShadow: "0px 6px 5px 1px #00000026",
      }}
    >
      <CardContent>
        <Stack
          spacing={2}
          sx={{
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <LocationOnOutlinedIcon
            sx={{
              fontSize: 56,
              color: "primary.primary",
            }}
          />

          <Typography
            component="h2"
            variant="h6"
            sx={{
              fontWeight: 600,
              color: "text.primary",
            }}
          >
            {t("location.selectCityTitle", "Select a city")}
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "text.secondary",
              maxWidth: 320,
            }}
          >
            {t(
              "location.selectCityDescription",
              "Choose a location to see current weather, forecasts and temperature information.",
            )}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}
