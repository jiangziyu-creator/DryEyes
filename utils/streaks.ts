import { getLastNDays } from "./dates";

export function calculateCurrentStreak(loggedDates: string[]) {
  const unique = new Set(loggedDates);
  let streak = 0;

  for (const date of getLastNDays(365).reverse()) {
    if (unique.has(date)) streak += 1;
    else if (streak > 0) break;
  }

  return streak;
}