export type SymptomLog = {
  id?: string;
  user_id: string;
  created_at?: string;
  log_date: string;
  dryness: number;
  burning: number;
  screen_time: number;
  notes?: string | null;
  pain: number;
  grittiness: number;
  blurry_vision: number;
  light_sensitivity: number;
  redness: number;
};