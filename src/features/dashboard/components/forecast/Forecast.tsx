import { Box, Typography } from "@mui/material";
import ForecastCard from "./ForecastCard";
import useDrag from "../../../../hooks/useDrag";

export interface ForecastDay {
  date: string;
  dayLabel: string;
  temperature: number;
  weatherImage: string;
}

interface ForecastProps {
  days: ForecastDay[];
}

export default function Forecast({ days }: ForecastProps) {
  const { sliderRef, isDragging, dragHandlers } = useDrag();

  return (
    <Box
      sx={{
        bgcolor: "gray.200",
        borderRadius: 6,
        boxShadow: "0px 6px 5px 1px #00000026",
        p: 2,
        pr:0,
        width: "100%",
        minWidth: 0,
        overflow: "hidden",
      }}
    >
      <Typography
        sx={{
          fontSize: "24px",
          fontWeight: 600,
          mb: 4,
        }}
      >
        2 Weeks Forecast
      </Typography>

      <Box
        ref={sliderRef}
        {...dragHandlers}
        sx={{
          display: "flex",
          flexWrap: "nowrap",
          alignItems: "stretch",
          gap: 2,

          overflowX: "auto",
          overflowY: "hidden",

          scrollSnapType: isDragging ? "none" : "x mandatory",
          scrollBehavior: isDragging ? "auto" : "smooth",

          cursor: isDragging ? "grabbing" : "grab",
          userSelect: "none",
          touchAction: "pan-x",

          scrollbarWidth: "none",
          msOverflowStyle: "none",

          "&::-webkit-scrollbar": {
            display: "none",
          },

          "& > *": {
            flex: {
              xs: "0 0 42%",
              sm: "0 0 25%",
              md: "0 0 16.6667%",
              lg: "0 0 8.5%",
            },
            minWidth: 0,
            scrollSnapAlign: "start",
          },
        }}
      >
        {days.slice(0, 14).map((day) => (
          <Box key={day.date}>
            <ForecastCard
              dayLabel={day.dayLabel}
              temperature={day.temperature}
              weatherImage={day.weatherImage}
            />
          </Box>
        ))}
      </Box>
    </Box>
  );
}
