export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export function toISODate(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function daysAgo(count: number) {
  const date = new Date();
  date.setDate(date.getDate() - count);
  return toISODate(date);
}

export function getLastNDays(count: number) {
  return Array.from({ length: count }).map((_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (count - 1 - index));
    return toISODate(date);
  });
}

export function formatShortDate(dateString: string) {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}