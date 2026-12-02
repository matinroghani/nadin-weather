import axiosInstance from "../../../services/http/axiosInstance";

import type { HistoricalWeatherResponse } from "../types/climateType";

interface HistoricalWeatherParams {
  latitude: number;
  longitude: number;
  startDate: string;
  endDate: string;
}

const HISTORICAL_WEATHER_API_URL =
  "https://archive-api.open-meteo.com/v1/archive";

export async function getHistoricalWeather(
  params: HistoricalWeatherParams,
  signal?: AbortSignal,
): Promise<HistoricalWeatherResponse> {
  const response = await axiosInstance.get<HistoricalWeatherResponse>(
    HISTORICAL_WEATHER_API_URL,
    {
      params: {
        latitude: params.latitude,
        longitude: params.longitude,
        start_date: params.startDate,
        end_date: params.endDate,
        daily: "temperature_2m_mean",
        temperature_unit: "celsius",
        timezone: "auto",
      },
      signal,
    },
  );

  return response.data;
}
