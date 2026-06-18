export type TreatmentLog = {
	id: string;
	user_id: string;
	treatment_id: string;
	log_date?: string | null;
	logged_at: string;
	scheduled_time?: string | null;
	note?: string | null;
};