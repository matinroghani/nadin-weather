import type { ForecastDay } from "../types/forecastDay";
import type { DailyForecastResponse } from "../types/weatherType";

import { getWeatherImage } from "./getWeatherImage";

export function mapForecastToDays(
  daily: DailyForecastResponse,
  locale: string,
): ForecastDay[] {
  return daily.time.flatMap((date, index) => {
    const temperature = daily.temperature_2m_max[index];

    if (temperature == null) {
      return [];
    }

    const dayLabel = new Intl.DateTimeFormat(locale, {
      weekday: "short",
      timeZone: "UTC",
    }).format(new Date(`${date}T12:00:00Z`));

    return [
      {
        date,
        dayLabel,
        temperature,
        weatherImage: getWeatherImage(temperature),
      },
    ];
  });
}
