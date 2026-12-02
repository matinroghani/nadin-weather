import { Card, CardContent, Stack, Divider, Typography } from "@mui/material";

import MainImage from "../../../../components/ui/Image";

type ForeCastProps = {
  dayLabel: string;
  temperature: number;
  weatherImage: string;
};

export default function ForecastCard({
  dayLabel,
  temperature,
  weatherImage,
}: ForeCastProps) {
  return (
    <Card
      elevation={0}
      sx={{
        bgcolor: "dashboard.300",
        borderRadius: 6,
        width: "100%",
        height: "100%",
      }}
    >
      <CardContent
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 5,
          py: 4,
          "&:last-child": {
            pb: 4,
          },
        }}
      >
        <Stack
          sx={{
            alignItems: "center",
            width: "50%",
          }}
          spacing={0.5}
        >
          <Typography
            sx={{
              fontWeight: 900,
              fontSize: "18px",
            }}
          >
            {dayLabel}
          </Typography>

          <Divider
            flexItem
            sx={{
              border: 0,
              height: "2px",
              background:
                "linear-gradient(90deg, transparent 0%, #7E7E7E 50%, transparent 100%)",
            }}
          />
        </Stack>

        <MainImage
          src={weatherImage}
          alt="Weather condition"
          sx={{
            width: "75%",
            height: "auto",
            objectFit: "contain",
          }}
        />

        <Typography
          sx={{
            fontWidth: 900,
            fontSize: "20px",
          }}
        >
          {temperature} °C
        </Typography>
      </CardContent>
    </Card>
  );
}
