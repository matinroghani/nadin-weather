
import { useEffect, useState } from "react";

import useDashboard from "./useDashboard";

import { getHistoricalWeather } from "../services/historicalWeatherService";
import { getHistoricalDateRange } from "../utils/getHistoricalDateRange";

import type {
  HistoricalWeatherResponse,
} from "../types/climateType";

type HistoricalWeatherState = {
  requestKey: string | null;
  status: "idle" | "loading" | "success" | "error";
  data: HistoricalWeatherResponse | null;
  error: string | null;
};

const initialState: HistoricalWeatherState = {
  requestKey: null,
  status: "idle",
  data: null,
  error: null,
};

export default function useHistoricalWeather() {
  const { selectedCity } = useDashboard();

  const latitude = selectedCity?.latitude;
  const longitude = selectedCity?.longitude;
  const timeZone = selectedCity?.timezone ?? "UTC";

  const hasLocation =
    latitude != null && longitude != null;

  const requestKey = hasLocation
    ? `${latitude}-${longitude}-${timeZone}`
    : null;

  const [state, setState] =
    useState<HistoricalWeatherState>(initialState);

  useEffect(() => {
    if (latitude == null || longitude == null) {
      return;
    }

    const controller = new AbortController();

    const { startDate, endDate } =
      getHistoricalDateRange(timeZone);

    const params = {
      latitude,
      longitude,
      startDate,
      endDate,
    };

    Promise.resolve()
      .then(() => {
        if (controller.signal.aborted) return null;

        setState({
          requestKey: `${latitude}-${longitude}-${timeZone}`,
          status: "loading",
          data: null,
          error: null,
        });

        return getHistoricalWeather(
          params,
          controller.signal,
        );
      })
      .then((data) => {
        if (!data || controller.signal.aborted) return;

        setState({
          requestKey: `${latitude}-${longitude}-${timeZone}`,
          status: "success",
          data,
          error: null,
        });
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;

        setState({
          requestKey: `${latitude}-${longitude}-${timeZone}`,
          status: "error",
          data: null,
          error:
            err instanceof Error
              ? err.message
              : "Failed to fetch historical weather data",
        });
      });

    return () => {
      controller.abort();
    };
  }, [latitude, longitude, timeZone]);

  const isCurrentRequest =
    requestKey !== null && state.requestKey === requestKey;

  return {
    historicalWeather: isCurrentRequest ? state.data : null,

    loading:
      hasLocation &&
      (!isCurrentRequest || state.status === "loading"),

    error: isCurrentRequest ? state.error : null,
  };
}
