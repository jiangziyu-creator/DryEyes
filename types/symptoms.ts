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
