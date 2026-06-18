import { supabase } from "@/lib/supabase";
import { todayISO } from "@/utils/dates";

export type SymptomLog = {
  id?: string;
  user_id: string;
  created_at?: string;
  log_date: string;
  dryness: number;
  burning: number;
  redness: number;
  light_sensitivity: number;
  blurry_vision: number;
  notes?: string | null;
};

export type SymptomPayload = {
  dryness: number;
  burning: number;
  redness: number;
  light_sensitivity: number;
  blurry_vision: number;
  notes?: string;
};

export async function saveSymptomSurvey(payload: SymptomPayload) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("You must be logged in.");

  const { data, error } = await supabase
    .from("symptom_logs")
    .upsert(
      {
        user_id: user.id,
        log_date: todayISO(),
        ...payload,
      },
      { onConflict: "user_id,log_date" }
    )
    .select()
    .single();

  if (error) throw error;
  return data as SymptomLog;
}

export async function fetchSymptomLogs(
  userId: string,
  days = 30
): Promise<SymptomLog[]> {
  const since = new Date();
  since.setDate(since.getDate() - days);
  const sinceISO = since.toISOString().slice(0, 10);

  const { data, error } = await supabase
    .from("symptom_logs")
    .select("*")
    .eq("user_id", userId)
    .gte("log_date", sinceISO)
    .order("log_date", { ascending: true });

  if (error) throw error;
  return (data ?? []) as SymptomLog[];
}

export async function getSymptomsSince(date: string): Promise<SymptomLog[]> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from("symptom_logs")
    .select("*")
    .eq("user_id", user.id)
    .gte("log_date", date)
    .order("log_date", { ascending: true });

  if (error) throw error;
  return (data ?? []) as SymptomLog[];
}