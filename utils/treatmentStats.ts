export type TreatmentLike = {
  id: string;
  name: string;
  frequency?: string | null;
  custom_times?: string[] | null;
};

export type LogLike = {
  id?: string;
  treatment_id: string;
  log_date?: string | null;
  logged_at?: string | null;
};

export type TreatmentDayStatus = "done" | "missed" | "pending" | "none";

export function todayKey() {
  return new Date().toISOString().split("T")[0];
}

export function addDays(dateKey: string, amount: number) {
  const date = new Date(`${dateKey}T12:00:00`);
  date.setDate(date.getDate() + amount);
  return date.toISOString().split("T")[0];
}

export function getExpectedDailyCount(treatment: TreatmentLike) {
  const frequency = (treatment.frequency || "").toLowerCase();

  if (frequency.includes("as needed")) return 0;
  if (frequency.includes("three")) return 3;
  if (frequency.includes("twice")) return 2;
  if (treatment.custom_times && treatment.custom_times.length > 0) {
    return treatment.custom_times.length;
  }

  return 1;
}

export function logsForTreatment(logs: LogLike[], treatmentId: string) {
  return logs.filter((log) => log.treatment_id === treatmentId);
}

export function loggedDateSet(logs: LogLike[], treatmentId: string) {
  return new Set(
    logsForTreatment(logs, treatmentId)
      .map((log) => log.log_date || log.logged_at?.split("T")[0])
      .filter(Boolean) as string[]
  );
}

export function getTreatmentStatusToday(
  treatment: TreatmentLike,
  logs: LogLike[]
): TreatmentDayStatus {
  const expected = getExpectedDailyCount(treatment);

  if (expected === 0) return "none";

  const dates = loggedDateSet(logs, treatment.id);

  if (dates.has(todayKey())) return "done";

  const firstTime = treatment.custom_times?.[0];

  if (firstTime) {
    const now = new Date();
    const [hour, minute] = firstTime.split(":").map(Number);
    const due = new Date();
    due.setHours(hour, minute || 0, 0, 0);

    if (now > due) return "missed";
  }

  return "pending";
}

export function calculateCurrentStreak(
  treatment: TreatmentLike,
  logs: LogLike[]
) {
  const expected = getExpectedDailyCount(treatment);
  if (expected === 0) return 0;

  const dates = loggedDateSet(logs, treatment.id);
  let cursor = todayKey();
  let streak = 0;

  if (!dates.has(cursor)) {
    cursor = addDays(cursor, -1);
  }

  while (dates.has(cursor)) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }

  return streak;
}

export function calculateBestStreak(
  treatment: TreatmentLike,
  logs: LogLike[],
  days = 90
) {
  const expected = getExpectedDailyCount(treatment);
  if (expected === 0) return 0;

  const dates = loggedDateSet(logs, treatment.id);
  let best = 0;
  let current = 0;
  let cursor = addDays(todayKey(), -(days - 1));

  for (let i = 0; i < days; i++) {
    if (dates.has(cursor)) {
      current += 1;
      best = Math.max(best, current);
    } else {
      current = 0;
    }

    cursor = addDays(cursor, 1);
  }

  return best;
}

export function calculateCompliancePercent(
  treatment: TreatmentLike,
  logs: LogLike[],
  days = 30
) {
  const expected = getExpectedDailyCount(treatment);
  if (expected === 0) return null;

  const dates = loggedDateSet(logs, treatment.id);
  let completeDays = 0;
  let cursor = addDays(todayKey(), -(days - 1));

  for (let i = 0; i < days; i++) {
    if (dates.has(cursor)) completeDays += 1;
    cursor = addDays(cursor, 1);
  }

  return Math.round((completeDays / days) * 100);
}

export function buildTreatmentHistory(
  treatment: TreatmentLike,
  logs: LogLike[],
  days = 14
) {
  const dates = loggedDateSet(logs, treatment.id);
  const expected = getExpectedDailyCount(treatment);
  const history = [];

  let cursor = todayKey();

  for (let i = 0; i < days; i++) {
    const done = dates.has(cursor);

    history.push({
      date: cursor,
      label: formatHistoryDate(cursor),
      status: expected === 0 ? "none" : done ? "done" : "missed",
    });

    cursor = addDays(cursor, -1);
  }

  return history;
}

export function formatHistoryDate(dateKey: string) {
  const today = todayKey();
  const yesterday = addDays(today, -1);

  if (dateKey === today) return "Today";
  if (dateKey === yesterday) return "Yesterday";

  const date = new Date(`${dateKey}T12:00:00`);

  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}