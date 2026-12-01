
import axiosInstance from "../../../services/http/axiosInstance";

import type { WeatherResponse } from "../types/weatherType";

const WEATHER_API_URL =
  "https://api.open-meteo.com/v1/forecast";

interface WeatherSearchParams {
  latitude: number;
  longitude: number;
}

export async function getWeather(
  params: WeatherSearchParams,
  signal?: AbortSignal,
): Promise<WeatherResponse> {
  const response = await axiosInstance.get<WeatherResponse>(
    WEATHER_API_URL,
    {
      params: {
        latitude: params.latitude,
        longitude: params.longitude,

        current: [
          "temperature_2m",
          "relative_humidity_2m",
          "apparent_temperature",
          "is_day",
          "precipitation",
          "weather_code",
          "wind_speed_10m",
          "wind_direction_10m",
        ].join(","),

        daily: [
          "weather_code",
          "temperature_2m_max",
          "temperature_2m_min",
          "precipitation_probability_max",
          "sunrise",
          "sunset",
        ].join(","),

        forecast_days: 14,
        timezone: "auto",
      },
      signal,
    },
  );

  return response.data;
}
