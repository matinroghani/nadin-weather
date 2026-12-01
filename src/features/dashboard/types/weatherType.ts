export type WeatherCode =
  | 0
  | 1
  | 2
  | 3
  | 45
  | 48
  | 51
  | 53
  | 55
  | 56
  | 57
  | 61
  | 63
  | 65
  | 66
  | 67
  | 71
  | 73
  | 75
  | 77
  | 80
  | 81
  | 82
  | 85
  | 86
  | 95
  | 96
  | 99;

// CURRENT WEATHER
export interface CurrentWeatherResponse {
  time: string;
  interval: number;

  temperature_2m: number;
  relative_humidity_2m: number;
  apparent_temperature: number;

  is_day: number;

  precipitation: number;
  weather_code: WeatherCode;

  wind_speed_10m: number;
  wind_direction_10m: number;
}

// DAILY FORECAST
export interface DailyForecastResponse {
  time: string[];

  weather_code: (WeatherCode | null)[];

  temperature_2m_max: (number | null)[];
  temperature_2m_min: (number | null)[];

  precipitation_probability_max: (number | null)[];

  sunrise: (string | null)[];
  sunset: (string | null)[];
}

// FORECAST API RESPONSE
export interface WeatherResponse {
  latitude: number;
  longitude: number;

  generationtime_ms: number;

  utc_offset_seconds: number;

  timezone: string;
  timezone_abbreviation: string;

  elevation: number;

  current_units: Record<string, string>;
  current: CurrentWeatherResponse;

  daily_units: Record<string, string>;
  daily: DailyForecastResponse;
}
