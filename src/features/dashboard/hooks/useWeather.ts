
import { useEffect, useState } from "react";

import useDashboard from "./useDashboard";
import { getWeather } from "../services/weatherService";

import type { WeatherResponse } from "../types/weatherType";

type WeatherRequestState =
  | {
      cityKey: null;
      status: "idle";
    }
  | {
      cityKey: string;
      status: "success";
      data: WeatherResponse;
    }
  | {
      cityKey: string;
      status: "error";
      error: string;
    };

export default function useWeather() {
  const { selectedCity } = useDashboard();

  const latitude = selectedCity?.latitude;
  const longitude = selectedCity?.longitude;
  const cityId = selectedCity?.id;

  const cityKey =
    cityId !== undefined &&
    latitude !== undefined &&
    longitude !== undefined
      ? `${cityId}:${latitude}:${longitude}`
      : null;

  const [requestState, setRequestState] =
    useState<WeatherRequestState>({
      cityKey: null,
      status: "idle",
    });

  useEffect(() => {
    if (
      cityKey === null ||
      latitude === undefined ||
      longitude === undefined
    ) {
      return;
    }

    // Store narrowed values in explicitly typed constants.
    const requestCityKey: string = cityKey;
    const requestLatitude: number = latitude;
    const requestLongitude: number = longitude;

    const controller = new AbortController();

    async function fetchWeather() {
      try {
        const data = await getWeather(
          {
            latitude: requestLatitude,
            longitude: requestLongitude,
          },
          controller.signal,
        );

        if (!controller.signal.aborted) {
          setRequestState({
            cityKey: requestCityKey,
            status: "success",
            data,
          });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setRequestState({
            cityKey: requestCityKey,
            status: "error",
            error:
              error instanceof Error
                ? error.message
                : "Failed to fetch weather data",
          });
        }
      }
    }

    fetchWeather();

    return () => {
      controller.abort();
    };
  }, [cityKey, latitude, longitude]);

  const isCurrentRequest =
    cityKey !== null && requestState.cityKey === cityKey;

  const weather =
    isCurrentRequest && requestState.status === "success"
      ? requestState.data
      : null;

  const error =
    isCurrentRequest && requestState.status === "error"
      ? requestState.error
      : null;

  const loading =
    cityKey !== null && !isCurrentRequest;

  return {
    weather,
    loading,
    error,
  };
}
