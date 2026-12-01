// HISTORICAL RESPONSE
export interface HistoricalDailyResponse {
  time: string[];

  temperature_2m_mean: (number | null)[];
}

export interface HistoricalWeatherResponse {
  latitude: number;
  longitude: number;

  generationtime_ms: number;

  utc_offset_seconds: number;

  timezone: string;
  timezone_abbreviation: string;

  elevation: number;

  daily_units: Record<string, string>;
  daily: HistoricalDailyResponse;
}

// MONTHLY TEMPERATURE
export interface MonthlyTemperature {
  month: number;
  averageTemperature: number | null;
}
