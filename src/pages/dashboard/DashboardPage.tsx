import { Alert, Box, CircularProgress, Typography } from "@mui/material";
import Forecast from "../../features/dashboard/components/forecast/Forecast";
import { useTranslation } from "react-i18next";
import useWeather from "../../features/dashboard/hooks/useWeather";
import { mapForecastToDays } from "../../features/dashboard/utils/forecastMapper";
import weatherImage from "../../assets/images/loginPage/Moon cloud mid rain.png";

export default function DashboardPage() {
  const { i18n, t } = useTranslation();
  const { weather, loading, error } = useWeather();

  const locale = i18n.resolvedLanguage ?? i18n.language;

  if (loading) {
    return (
      <Box sx={{ display: "grid", placeItems: "center", p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error"> {error}</Alert>;
  }

  if (!weather) {
    return (
      <Typography>
        {t("location.selectCity", "Please select a city")}
      </Typography>
    );
  }

  const forecastDays = mapForecastToDays(weather.daily, locale, weatherImage);

  return (
    <Box sx={{ p: 3 }}>
      <Forecast days={forecastDays} />
    </Box>
  );
}
