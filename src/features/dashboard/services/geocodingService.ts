import axiosInstance from "../../../services/http/axiosInstance";

import type {
  GeocodingResponse,
  GeocodingResult,
  GeocodingSearchParams,
} from "../types/locationType";

const GEOCODING_API_URL =
  "https://geocoding-api.open-meteo.com/v1/search";

export async function searchCities(
  params: GeocodingSearchParams,
  signal?: AbortSignal,
): Promise<GeocodingResult[]> {
  const name = params.name.trim();

  if (name.length < 2) {
    return [];
  }

  const response = await axiosInstance.get<GeocodingResponse>(
    GEOCODING_API_URL,
    {
      params: {
        name,
        count: params.count ?? 5,
        language: params.language ?? "en",
        format: "json",
      },
      signal,
    },
  );

  return response.data.results ?? [];
}