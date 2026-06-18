import { supabase } from "@/lib/supabase";
import { todayISO } from "@/utils/dates";

export type TreatmentLog = {
  id?: string;
  user_id: string;
  treatment_id: string;
  log_date?: string | null;
  logged_at?: string | null;
  scheduled_time?: string | null;
};

export async function logTreatment(
  userIdOrTreatmentId: string,
  maybeTreatmentId?: string,
  scheduledTime?: string
) {
  let userId = "";
  let treatmentId = "";

  if (maybeTreatmentId) {
    userId = userIdOrTreatmentId;
    treatmentId = maybeTreatmentId;
  } else {
    treatmentId = userIdOrTreatmentId;

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError) throw userError;
    if (!user) throw new Error("You must be logged in.");

    userId = user.id;
  }

  const { data, error } = await supabase
    .from("treatment_logs")
    .insert({
      user_id: userId,
      treatment_id: treatmentId,
      scheduled_time: scheduledTime ?? null,
      logged_at: new Date().toISOString(),
      log_date: todayISO(),
    })
    .select()
    .single();

  if (error) throw error;
  return data as TreatmentLog;
}

export async function fetchLogs(userId: string, days = 90): Promise<TreatmentLog[]> {
  const since = new Date();
  since.setDate(since.getDate() - days);
  const sinceISO = since.toISOString().slice(0, 10);

  const { data, error } = await supabase
    .from("treatment_logs")
    .select("*")
    .eq("user_id", userId)
    .gte("log_date", sinceISO)
    .order("logged_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as TreatmentLog[];
}

export async function getTodayLogs(): Promise<TreatmentLog[]> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from("treatment_logs")
    .select("*")
    .eq("user_id", user.id)
    .eq("log_date", todayISO());

  if (error) throw error;
  return (data ?? []) as TreatmentLog[];
}

export async function getLogsSince(date: string): Promise<TreatmentLog[]> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from("treatment_logs")
    .select("*")
    .eq("user_id", user.id)
    .gte("log_date", date)
    .order("logged_at", { ascending: true });

  if (error) throw error;
  return (data ?? []) as TreatmentLog[];
}