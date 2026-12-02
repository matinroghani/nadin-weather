import { lazy, Suspense } from "react";
import { Alert, Box, CircularProgress } from "@mui/material";
import { useTranslation } from "react-i18next";

import useDashboard from "../../features/dashboard/hooks/useDashboard";
import useWeather from "../../features/dashboard/hooks/useWeather";
import useHistoricalWeather from "../../features/dashboard/hooks/useHistoricalWeather";

import CurrentWeather from "../../features/dashboard/components/currentWeather/CurrentWeather";
import Forecast from "../../features/dashboard/components/forecast/Forecast";
import NoCitySelected from "../../features/dashboard/components/NoCitySelected";

import { mapCurrentWeather } from "../../features/dashboard/utils/currentWeatherMapper";
import { mapForecastToDays } from "../../features/dashboard/utils/forecastMapper";
import { mapDailyToMonthlyAverages } from "../../features/dashboard/utils/monthlyTemperatureMapper";

const MonthlyTemperature = lazy(
  () =>
    import("../../features/dashboard/components/monthlyTemperature/MonthlyTemperature"),
);

export default function DashboardPage() {
  const { t, i18n } = useTranslation();

  const { selectedCity } = useDashboard();

  const { weather, loading, error } = useWeather();

  const {
    historicalWeather,
    loading: historicalLoading,
    error: historicalError,
  } = useHistoricalWeather();

  const locale = i18n.resolvedLanguage ?? "en";

  if (loading) {
    return (
      <Box sx={{ display: "grid", placeItems: "center", p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  if (!weather || !selectedCity) {
    return (
      <Box sx={{ p: 2, width: "100%" }}>
        <NoCitySelected />
      </Box>
    );
  }

  const currentWeather = mapCurrentWeather(weather, selectedCity, locale);

  const forecastDays = mapForecastToDays(weather.daily, locale);

  const monthlyTemperatureData = historicalWeather
    ? mapDailyToMonthlyAverages(historicalWeather.daily)
    : [];

  return (
    <Box
      sx={{
        p: 2,
        display: "flex",
        flexDirection: "column",
        gap: 4,
        width: "100%",
        minWidth: 0,
      }}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            md: "1fr 2fr",
          },
          alignItems: "stretch",
          gap: 5,
          width: "100%",
          minWidth: 0,
        }}
      >
        <Box
          sx={{
            width: "100%",
            minWidth: 0,
            display: "flex",
            alignItems: "stretch",

            "& > *": {
              width: "100%",
              minWidth: 0,
              flex: 1,
            },
          }}
        >
          <CurrentWeather {...currentWeather} />
        </Box>

        <Box
          sx={{
            width: "100%",
            minWidth: 0,
            display: "flex",
            alignItems: "stretch",

            "& > *": {
              width: "100%",
              minWidth: 0,
              flex: 1,
            },
          }}
        >
          {historicalLoading ? (
            <Box
              sx={{
                display: "grid",
                placeItems: "center",
                width: "100%",
                minHeight: 0,
                bgcolor: "dashboard.200",
                borderRadius: 4,
                boxShadow: "none",
              }}
            >
              <CircularProgress />
            </Box>
          ) : historicalError ? (
            <Alert severity="warning" sx={{ width: "100%" }}>
              {t(
                "weather.historicalError",
                "Unable to load historical weather data",
              )}
            </Alert>
          ) : (
            <Suspense
              fallback={
                <Box
                  sx={{
                    display: "grid",
                    placeItems: "center",
                    width: "100%",
                    minHeight: 200,
                    bgcolor: "dashboard.200",
                    borderRadius: 4,
                  }}
                >
                  <CircularProgress />
                </Box>
              }
            >
              <MonthlyTemperature data={monthlyTemperatureData} />
            </Suspense>
          )}
        </Box>
      </Box>

      {/* Forecast */}
      <Forecast days={forecastDays} />
    </Box>
  );
}
