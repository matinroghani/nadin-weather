interface HistoricalDateRange {
  startDate: string;
  endDate: string;
}

function getDateParts(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const getPart = (type: string) =>
    parts.find((part) => part.type === type)?.value ?? "";

  return {
    year: Number(getPart("year")),
    month: Number(getPart("month")),
    day: Number(getPart("day")),
  };
}

function formatDate(year: number, month: number, day: number): string {
  return [
    year,
    String(month).padStart(2, "0"),
    String(day).padStart(2, "0"),
  ].join("-");
}

export function getHistoricalDateRange(timeZone: string): HistoricalDateRange {
  const today = getDateParts(new Date(), timeZone);

  const previousYear = today.year - 1;

  const lastDayOfPreviousMonth = new Date(
    Date.UTC(previousYear, today.month, 0),
  ).getUTCDate();

  const startDay = Math.min(today.day, lastDayOfPreviousMonth);

  return {
    startDate: formatDate(previousYear, today.month, startDay),
    endDate: formatDate(today.year, today.month, today.day),
  };
}
