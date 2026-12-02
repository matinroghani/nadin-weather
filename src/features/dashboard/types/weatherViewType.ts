export interface CurrentWeatherData {
  location: string;
  day: string;
  date: string;
  time: string;
  temperature: number;
  high: number;
  low: number;
  condition: string;
  feelsLike: number;
  weatherImage: string;
}