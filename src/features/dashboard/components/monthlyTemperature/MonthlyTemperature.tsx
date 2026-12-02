import { Box, Card, CardContent, Typography } from "@mui/material";
import { LineChart } from "@mui/x-charts/LineChart";
import { useTranslation } from "react-i18next";

import type { MonthlyTemperature as MonthlyTemperatureData } from "../../types/climateType";

interface MonthlyTemperatureProps {
  data: MonthlyTemperatureData[];
}

export default function MonthlyTemperature({ data }: MonthlyTemperatureProps) {
  const { t, i18n } = useTranslation();

  const locale = i18n.resolvedLanguage ?? "en";

  const cardSx = {
    width: "100%",
    height: { xs: "auto", md: "100%" },
    minHeight: { xs: 360, md: 0 },
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
    bgcolor: "dashboard.200",
    borderRadius: 4,
    boxShadow: "0px 6px 5px 1px #00000026",
  };

  if (data.length === 0) {
    return (
      <Card component="section" elevation={0} sx={cardSx}>
        <CardContent sx={{ p: 2, flex: 1 }}>
          <Typography>
            {t(
              "weather.noHistoricalData",
              "No historical temperature data available",
            )}
          </Typography>
        </CardContent>
      </Card>
    );
  }

  // Sort data chronologically.
  const sortedData = [...data].sort(
    (a, b) => a.year - b.year || a.month - b.month,
  );

  const monthLabels = sortedData.map(({ year, month }) => {
    return `${year}-${month}`;
  });

  const temperatures = sortedData.map(
    ({ averageTemperature }) => averageTemperature,
  );

  // Calculate Y-axis range dynamically.
  const minTemperature = Math.min(...temperatures);
  const maxTemperature = Math.max(...temperatures);

  const padding = Math.max((maxTemperature - minTemperature) * 0.15, 2);

  const axisMin = Math.floor((minTemperature - padding) / 10) * 10;
  const axisMax = Math.ceil((maxTemperature + padding) / 10) * 10;

  const tickInterval = Array.from(
    { length: Math.floor((axisMax - axisMin) / 10) + 1 },
    (_, index) => axisMin + index * 10,
  );

  return (
    <Card
      component="section"
      aria-label={t("weather.averageMonthlyTemperature")}
      elevation={0}
      sx={cardSx}
    >
      <CardContent
        sx={{
          p: 2,
          display: "flex",
          flexDirection: "column",
          flex: 1,
          minHeight: 0,
          "&:last-child": {
            pb: 2,
          },
        }}
      >
        <Typography
          component="h2"
          sx={{
            mb: 2,
            fontWeight: 600,
            fontSize: { xs: "1rem", sm: "1.25rem" },
            color: "text.primary",
          }}
        >
          {t(
            "weather.averageMonthlyTemperature",
            "Average Monthly Temperature",
          )}
        </Typography>

        <Box
          sx={{
            flex: 1,
            minHeight: 0,
            width: "100%",
            minWidth: 0,
          }}
        >
          <LineChart
            xAxis={[
              {
                scaleType: "point",
                data: monthLabels,
                valueFormatter: (value: string) => {
                  const [, month] = value.split("-");

                  return new Intl.DateTimeFormat(locale, {
                    month: "short",
                    timeZone: "UTC",
                  }).format(new Date(Date.UTC(2020, Number(month) - 1, 1)));
                },
                tickPlacement: "middle",
                tickLabelPlacement: "middle",
                tickSize: 0,
                disableLine: true,
                disableTicks: true,
                tickLabelStyle: {
                  fontSize: 12,
                  fill: "text.primary",
                },
              },
            ]}
            yAxis={[
              {
                min: axisMin,
                max: axisMax,
                tickInterval,
                valueFormatter: (value: number) => `${value}°C`,
                tickSize: 0,
                disableLine: true,
                disableTicks: true,
                tickLabelStyle: {
                  fontSize: 12,
                  fill: "text.primary",
                },
              },
            ]}
            series={[
              {
                id: "temperature",
                data: temperatures,
                label: t("weather.averageMonthlyTemperature"),
                curve: "linear",
                connectNulls: false,
                showMark: false,
                color: "url(#temperature-gradient)",
                valueFormatter: (value) =>
                  value == null ? "-" : `${value} °C`,
              },
            ]}
            hideLegend
            grid={{
              horizontal: true,
              vertical: false,
            }}
            disableLineItemHighlight
            margin={{
              top: 8,
              bottom: 0,
              left: 8,
              right: 8,
            }}
            sx={{
              width: "100%",
              height: "100%",

              "& .MuiChartsGrid-line": {
                stroke: "#AFBCC4",
                strokeOpacity: 0.75,
                strokeDasharray: "5 5",
              },
            }}
          >
            <defs>
              <linearGradient
                id="temperature-gradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#4CDFE8" />
                <stop offset="100%" stopColor="#7947F7" />
              </linearGradient>
            </defs>
          </LineChart>
        </Box>
      </CardContent>
    </Card>
  );
}
