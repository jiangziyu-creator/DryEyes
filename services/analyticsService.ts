import { supabase } from "@/lib/supabase";
import { fetchTreatments } from "@/services/treatmentService";
import type { Treatment } from "@/types/treatment";
import { fetchLogs } from "@/services/logService";
import { fetchSymptomLogs } from "@/services/symptomService";
import {
  calculateBestStreak,
  calculateCompliancePercent,
  calculateCurrentStreak,
  getTreatmentStatusToday,
} from "@/utils/treatmentStats";

export type TreatmentAnalytics = {
  treatment: Treatment;
  statusToday: "done" | "missed" | "pending" | "none";
  currentStreak: number;
  bestStreak: number;
  compliance30: number | null;
};

export async function fetchDashboardAnalytics(userId: string) {
  const treatments = await fetchTreatments(userId);
  const logs = await fetchLogs(userId, 90);
  const symptoms = await fetchSymptomLogs(userId, 90);

  const analytics: TreatmentAnalytics[] = treatments.map((treatment) => ({
    treatment,
    statusToday: getTreatmentStatusToday(treatment, logs),
    currentStreak: calculateCurrentStreak(treatment, logs),
    bestStreak: calculateBestStreak(treatment, logs, 90),
    compliance30: calculateCompliancePercent(treatment, logs, 30),
  }));

  const completeToday = analytics.filter((item) => item.statusToday === "done").length;
  const remainingToday = analytics.filter(
    (item) => item.statusToday === "pending" || item.statusToday === "missed"
  ).length;

  const averageCompliance30 =
    analytics.length === 0
      ? 0
      : Math.round(
          analytics.reduce((sum, item) => sum + (item.compliance30 || 0), 0) /
            analytics.length
        );

  const bestCurrentStreak =
    analytics.length === 0
      ? 0
      : Math.max(...analytics.map((item) => item.currentStreak));

  const latestSymptom = symptoms[0] || null;

  return {
    treatments,
    logs,
    symptoms,
    analytics,
    completeToday,
    remainingToday,
    averageCompliance30,
    bestCurrentStreak,
    latestSymptom,
  };
}

export async function fetchUserIdOrRedirect() {
  const { data } = await supabase.auth.getUser();
  return data.user?.id || null;
}