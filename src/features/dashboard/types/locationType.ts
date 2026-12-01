
export type GeocodingLanguage = "fa" | "en" | "de";

// API-REQUEST
export interface GeocodingSearchParams {
  name: string;
  count?: number;
  language?: GeocodingLanguage;
}

// API-RESPONSE
export interface GeocodingResult {
  id: number;
  name: string;

  latitude: number;
  longitude: number;

  country?: string;
  country_code?: string;

  admin1?: string;
  admin2?: string;

  timezone?: string;
}

export interface GeocodingResponse {
  results?: GeocodingResult[];
  generationtime_ms: number;
}

// APP MODEL
export interface SelectedCity {
  id: number;
  name: string;

  latitude: number;
  longitude: number;

  country?: string;
  country_code?: string;
  timezone?: string;
}
