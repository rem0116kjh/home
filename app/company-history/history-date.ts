const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });
const dayFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

export function formatHistoryDate(date: string) {
  if (date.length === 4) return date;
  const dayKnown = date.length === 10;
  const value = new Date(`${dayKnown ? date : date + "-01"}T00:00:00Z`);
  return (dayKnown ? dayFormat : monthFormat).format(value);
}
