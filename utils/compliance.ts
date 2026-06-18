export function getTreatmentTimes(treatment: any): string[] {
  if (Array.isArray(treatment.custom_times) && treatment.custom_times.length > 0) {
    return treatment.custom_times;
  }

  if (Array.isArray(treatment.times) && treatment.times.length > 0) {
    return treatment.times;
  }

  if (Array.isArray(treatment.reminder_times) && treatment.reminder_times.length > 0) {
    return treatment.reminder_times;
  }

  return [];
}

export function getScheduledCountForTreatment(treatment: any) {
  if (treatment.frequency === "as_needed") return 0;

  const times = getTreatmentTimes(treatment);
  return Math.max(times.length, 1);
}

export function getDailyScheduledCount(treatments: any[]) {
  return treatments.reduce(
    (total, treatment) => total + getScheduledCountForTreatment(treatment),
    0
  );
}

export function calculateCompliancePercent(completed: number, scheduled: number) {
  if (scheduled <= 0) return 0;
  return Math.min(100, Math.round((completed / scheduled) * 100));
}