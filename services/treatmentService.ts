import { supabase } from "@/lib/supabase";

export type Treatment = {
  id: string;
  user_id: string;
  name: string;
  type?: string | null;
  frequency?: string | null;
  custom_times?: string[] | null;
  times?: string[] | null;
  notes?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
};

export async function fetchTreatments(userId: string): Promise<Treatment[]> {
  const { data, error } = await supabase
    .from("treatments")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as Treatment[];
}

export async function getTreatments(): Promise<Treatment[]> {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) throw userError;
  if (!user) return [];

  return fetchTreatments(user.id);
}

export async function getUserTreatments(): Promise<Treatment[]> {
  return getTreatments();
}

export async function fetchTreatmentById(
  userId: string,
  id: string
): Promise<Treatment | null> {
  const { data, error } = await supabase
    .from("treatments")
    .select("*")
    .eq("user_id", userId)
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  return data as Treatment | null;
}

export async function getTreatmentById(id: string): Promise<Treatment | null> {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) throw userError;
  if (!user) return null;

  return fetchTreatmentById(user.id, id);
}

export async function createTreatment(payload: Partial<Treatment>) {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) throw userError;
  if (!user) throw new Error("You must be logged in.");

  const { data, error } = await supabase
    .from("treatments")
    .insert({
      ...payload,
      user_id: user.id,
    })
    .select()
    .single();

  if (error) throw error;
  return data as Treatment;
}

export async function updateTreatment(
  userIdOrId: string,
  idOrPayload: string | Partial<Treatment>,
  maybePayload?: Partial<Treatment>
) {
  const isOldSignature = typeof idOrPayload === "string";

  const id = isOldSignature ? idOrPayload : userIdOrId;
  const payload = isOldSignature ? maybePayload : idOrPayload;
  const userId = isOldSignature ? userIdOrId : null;

  let query = supabase.from("treatments").update(payload).eq("id", id);

  if (userId) {
    query = query.eq("user_id", userId);
  }

  const { data, error } = await query.select().single();

  if (error) throw error;
  return data as Treatment;
}

export async function deleteTreatment(
  userIdOrId: string,
  maybeId?: string
): Promise<boolean> {
  const id = maybeId ?? userIdOrId;
  const userId = maybeId ? userIdOrId : null;

  let query = supabase.from("treatments").delete().eq("id", id);

  if (userId) {
    query = query.eq("user_id", userId);
  }

  const { error } = await query;

  if (error) throw error;
  return true;
}