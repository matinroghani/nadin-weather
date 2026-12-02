import type { WeatherResponse } from "../types/weatherType";
import type { SelectedCity } from "../types/locationType";
import type { CurrentWeatherData } from "../types/weatherViewType";

import { getWeatherCondition } from "./getWeatherCondition";
import { getWeatherImage } from "./getWeatherImage";

export function mapCurrentWeather(
  weather: WeatherResponse,
  city: SelectedCity,
  locale: string,
): CurrentWeatherData {
  const currentDateTime = weather.current.time;
  const [datePart, time] = currentDateTime.split("T");

  const dateObject = new Date(`${datePart}T12:00:00Z`);

  const day = new Intl.DateTimeFormat(locale, {
    weekday: "long",
    timeZone: "UTC",
  }).format(dateObject);

  const date = new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(dateObject);

  const location = city.country ? `${city.name}, ${city.country}` : city.name;

  const temperature = weather.current.temperature_2m;

  return {
    location,
    day,
    date,
    time,
    temperature,
    high: weather.daily.temperature_2m_max[0] ?? temperature,
    low: weather.daily.temperature_2m_min[0] ?? temperature,
    condition: getWeatherCondition(weather.current.weather_code),
    feelsLike: weather.current.apparent_temperature,
    weatherImage: getWeatherImage(temperature),
  };
}
