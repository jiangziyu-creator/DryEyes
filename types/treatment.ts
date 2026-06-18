export type Treatment = {
	id: string;
	user_id: string;
	name: string;
	type?: string | null;
	frequency?: string | null;
	custom_times?: string[] | null;
	times?: string[] | null;
	reminder_enabled?: boolean;
	notes?: string | null;
	reorder_url?: string | null;
	supply_count?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
};