import { Card, CardContent, Chip, Stack, Typography } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { useTranslation } from "react-i18next";
import MainImage from "../../../../components/ui/Image";

export interface CurrentWeatherProps {
  location: string;
  day: string;
  date: string;
  time: string;
  temperature: number;
  high: number;
  low: number;
  condition: string;
  feelsLike: number;
  weatherImage: string;
}

export default function CurrentWeather({
  location,
  day,
  date,
  time,
  temperature,
  high,
  low,
  condition,
  feelsLike,
  weatherImage,
}: CurrentWeatherProps) {
  const { t, i18n } = useTranslation();

  const formattedTime = new Intl.DateTimeFormat(i18n.resolvedLanguage ?? "en", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(`1970-01-01T${time}:00Z`));

  return (
    <Card
      component="section"
      aria-label={t("weather.currentWeatherAria")}
      elevation={0}
      sx={{
        width: "100%",
        minWidth: 0,
        bgcolor: "dashboard.200",
        borderRadius: 4,
        boxShadow: "0px 6px 5px 1px #00000026",
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Stack
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "stretch", sm: "center" },
            gap: { xs: 3, sm: 2, md: 4 },
          }}
        >
          <Stack
            sx={{
              flex: "1 1 0",
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: { xs: 1.5, sm: 2 },
            }}
          >
            <Chip
              icon={<LocationOnIcon />}
              label={location}
              sx={{
                maxWidth: "100%",
                borderRadius: 10,
                bgcolor: "#CDD9E0",
                color: "#3D4852",
                fontWeight: 500,
                px: 1,
                "& .MuiChip-label": {
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                },
                "& .MuiChip-icon": {
                  color: "dashboard.700",
                },
              }}
            />

            <Stack
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 0.5,
              }}
            >
              <Typography
                component="h2"
                sx={{
                  fontSize: { xs: "1.75rem", sm: "2.25rem", md: "2.5rem" },
                  fontWeight: 700,
                  lineHeight: 1.2,
                  color: "text.primary",
                }}
              >
                {day}
              </Typography>

              <Stack
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  flexWrap: "wrap",
                  columnGap: 3,
                  rowGap: 0.5,
                }}
              >
                <Typography color="text.secondary">{date}</Typography>
                <Typography color="text.secondary">{formattedTime}</Typography>
              </Stack>
            </Stack>

            <Stack
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 0.5,
              }}
            >
              <Typography
                sx={{
                  fontSize: { xs: "2.5rem", sm: "3rem", md: "3.5rem" },
                  fontWeight: 700,
                  lineHeight: 1.1,
                  color: "text.primary",
                }}
              >
                {temperature}
                {t("weather.temperatureUnit")}
              </Typography>

              <Typography color="text.secondary">
                {t("weather.highLow", { high, low })}
              </Typography>
            </Stack>
          </Stack>

          <Stack
            sx={{
              flex: { xs: "1 1 auto", sm: "0 1 38%" },
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
            }}
          >
            <MainImage
              src={weatherImage}
              alt={t(condition)}
              sx={{ width: "45%", height: "auto", objectFit: "contain" }}
            />

            <Typography
              sx={{
                fontSize: { xs: "1.75rem", sm: "2.25rem", md: "2.5rem" },
                fontWeight: 500,
                lineHeight: 1.2,
                textAlign: "center",
                color: "text.primary",
              }}
            >
              {t(condition)}
            </Typography>

            <Typography sx={{ color: "text.secondary", textAlign: "center" }}>
              {t("weather.feelsLike", { temp: feelsLike })}
            </Typography>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
