import { useEffect, useState } from "react";
import { Autocomplete, CircularProgress, TextField } from "@mui/material";
import { useTranslation } from "react-i18next";

import useDashboard from "../hooks/useDashboard";
import { searchCities } from "../services/geocodingService";

import type {
  GeocodingLanguage,
  GeocodingResult,
  SelectedCity,
} from "../types/locationType";

function getCityLabel(city: SelectedCity): string {
  return city.country ? `${city.name}, ${city.country}` : city.name;
}

function mapToSelectedCity(city: GeocodingResult): SelectedCity {
  return {
    id: city.id,
    name: city.name,
    latitude: city.latitude,
    longitude: city.longitude,
    country: city.country,
    country_code: city.country_code,
    timezone: city.timezone,
  };
}

export default function LocationSelector() {
  const { t, i18n } = useTranslation();
  const { selectedCity, setSelectedCity } = useDashboard();

  const [inputValue, setInputValue] = useState("");
  const [options, setOptions] = useState<SelectedCity[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchError, setSearchError] = useState(false);

  const currentLanguage = (
    i18n.resolvedLanguage ?? i18n.language
  ).toLowerCase();

  const language: GeocodingLanguage = currentLanguage.startsWith("fa")
    ? "fa"
    : currentLanguage.startsWith("de")
      ? "de"
      : "en";

  const query = inputValue.trim();

  const autocompleteOptions =
    query.length < 2
      ? selectedCity
        ? [selectedCity]
        : []
      : selectedCity && query === getCityLabel(selectedCity)
        ? [selectedCity]
        : options;

  useEffect(() => {
    if (query.length < 2) {
      return;
    }

    if (selectedCity && query === getCityLabel(selectedCity)) {
      return;
    }

    const controller = new AbortController();

    const timeoutId = setTimeout(async () => {
      setLoading(true);

      try {
        const results = await searchCities(
          {
            name: query,
            count: 5,
            language,
          },
          controller.signal,
        );

        setOptions(results.map(mapToSelectedCity));
      } catch {
        if (!controller.signal.aborted) {
          setOptions([]);
          setSearchError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 400);

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [query, language, selectedCity]);

  const handleCityChange = (
    _event: React.SyntheticEvent,
    city: SelectedCity | null,
  ) => {
    setSelectedCity(city);
    setInputValue(city ? getCityLabel(city) : "");
    setLoading(false);
    setSearchError(false);
  };

  const handleInputChange = (
    _event: React.SyntheticEvent,
    newInputValue: string,
    reason: string,
  ) => {
    if (reason === "input" || reason === "clear") {
      setInputValue(newInputValue);
      setLoading(false);
      setSearchError(false);
    }
  };

  return (
    <Autocomplete<SelectedCity>
      fullWidth
      options={autocompleteOptions}
      value={selectedCity}
      inputValue={inputValue}
      loading={loading}
      filterOptions={(items) => items}
      getOptionLabel={getCityLabel}
      isOptionEqualToValue={(option, value) => option.id === value.id}
      onChange={handleCityChange}
      onInputChange={handleInputChange}
      noOptionsText={
        searchError
          ? t("location.searchError", "Unable to search cities")
          : query.length < 2
            ? t("location.minCharacters", "Type at least 2 characters")
            : t("location.noResults", "No cities found")
      }
      loadingText={t("location.loading", "Searching...")}
      renderInput={(params) => (
        <TextField
          {...params}
          label={t("location.label")}
          placeholder={t("location.placeholder", "Search for a city")}
          slotProps={{
            ...params.slotProps,
            input: {
              ...params.slotProps.input,
              endAdornment: (
                <>
                  {loading && <CircularProgress color="inherit" size={18} />}
                  {params.slotProps.input.endAdornment}
                </>
              ),
            },
          }}
        />
      )}
    />
  );
}
