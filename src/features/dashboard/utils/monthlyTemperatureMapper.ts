import type {
  HistoricalDailyResponse,
  MonthlyTemperature,
} from "../types/climateType";

interface MonthlyAccumulator {
  year: number;
  month: number;
  total: number;
  count: number;
}

export function mapDailyToMonthlyAverages(
  daily: HistoricalDailyResponse,
): MonthlyTemperature[] {
  const monthlyData = new Map<string, MonthlyAccumulator>();

  daily.time.forEach((date, index) => {
    const temperature = daily.temperature_2m_mean[index];

    // Ignore missing or invalid values.
    if (temperature == null || !Number.isFinite(temperature)) {
      return;
    }

    const [year, month] = date.split("-").map(Number);

    if (
      !Number.isInteger(year) ||
      !Number.isInteger(month) ||
      month < 1 ||
      month > 12
    ) {
      return;
    }

    const key = `${year}-${String(month).padStart(2, "0")}`;

    const existing = monthlyData.get(key);

    if (existing) {
      existing.total += temperature;
      existing.count += 1;
    } else {
      monthlyData.set(key, {
        year,
        month,
        total: temperature,
        count: 1,
      });
    }
  });

  return Array.from(monthlyData.values())
    .sort((a, b) => a.year - b.year || a.month - b.month)
    .map(({ year, month, total, count }) => ({
      year,
      month,
      averageTemperature: Number((total / count).toFixed(1)),
      daysCount: count,
    }));
}
