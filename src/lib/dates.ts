const dateOnly = new Intl.DateTimeFormat("fr-MA", {
  timeZone: "UTC",
  day: "numeric",
  month: "long",
  year: "numeric",
});

const dateTime = new Intl.DateTimeFormat("fr-MA", {
  timeZone: "Africa/Casablanca",
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

/** "4 décembre 2026" from an ISO date or timestamp; null when unknown/invalid. */
export function formatDateFr(value: string | null | undefined): string | null {
  if (!value) return null;
  const day = value.slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return null;
  const parsed = new Date(`${day}T00:00:00Z`);
  return Number.isNaN(parsed.getTime()) ? null : dateOnly.format(parsed);
}

/** "4 décembre 2026 à 10:15" (Casablanca) from an ISO timestamp. */
export function formatDateTimeFr(
  value: string | null | undefined,
): string | null {
  if (!value) return null;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return null;
  return dateTime.format(parsed);
}
