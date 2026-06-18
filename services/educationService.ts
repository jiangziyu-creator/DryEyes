import { supabase } from "@/lib/supabase";
import { EDUCATION } from "@/constants/education";

export function getEducation() {
  return EDUCATION;
}

export function getEducationById(id: string) {
  return EDUCATION.find((e) => e.id === id);
}

export async function getCompletedEducationIds(): Promise<string[]> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from("education_progress")
    .select("education_id")
    .eq("user_id", user.id);

  if (error) throw error;

  return (data ?? []).map((item: any) => item.education_id);
}

export async function completeEducationLesson(id: string) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("You must be logged in.");

  const { error } = await supabase.from("education_progress").upsert(
    {
      user_id: user.id,
      education_id: id,
    },
    { onConflict: "user_id,education_id" }
  );

  if (error) throw error;
  return true;
}
