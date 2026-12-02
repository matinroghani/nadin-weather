import type { WeatherCode } from "../types/weatherType";

export function getWeatherCondition(code: WeatherCode): string {
  return `weatherConditions.${code}`;
}
