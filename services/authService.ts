import AsyncStorage from "@react-native-async-storage/async-storage";
import { supabase } from "@/lib/supabase";
import { AuthProfile } from "@/types/auth";

const DISCLAIMER_ACCEPTANCE_KEY = "eyedry_accepted_disclaimer";

type ProfileUpdatePayload = Partial<
  Pick<
    AuthProfile,
    "accepted_disclaimer" | "accepted_disclaimer_at" | "onboarding_complete" | "updated_at" | "email"
  >
>;

export async function getLocalDisclaimerAccepted() {
  const value = await AsyncStorage.getItem(DISCLAIMER_ACCEPTANCE_KEY);
  return value === "true";
}

export async function setLocalDisclaimerAccepted(value: boolean) {
  if (value) {
    await AsyncStorage.setItem(DISCLAIMER_ACCEPTANCE_KEY, "true");
  } else {
    await AsyncStorage.removeItem(DISCLAIMER_ACCEPTANCE_KEY);
  }
}

export async function clearLocalDisclaimerAccepted() {
  await AsyncStorage.removeItem(DISCLAIMER_ACCEPTANCE_KEY);
}

export async function getProfile(userId: string): Promise<AuthProfile | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .maybeSingle();

  if (error) throw error;
  return data as AuthProfile | null;
}

export async function updateProfile(
  userId: string,
  payload: ProfileUpdatePayload
): Promise<AuthProfile> {
  const { data, error } = await supabase
    .from("profiles")
    .upsert(
      {
        id: userId,
        ...payload,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id" }
    )
    .select()
    .single();

  if (error) throw error;
  return data as AuthProfile;
}

export async function markDisclaimerAccepted(userId: string) {
  return updateProfile(userId, {
    accepted_disclaimer: true,
    accepted_disclaimer_at: new Date().toISOString(),
  });
}

export async function markOnboardingComplete(userId: string) {
  return updateProfile(userId, { onboarding_complete: true });
}

export async function syncDisclaimerWithProfile(userId: string) {
  const localAccepted = await getLocalDisclaimerAccepted();
  if (!localAccepted) return false;

  await markDisclaimerAccepted(userId);
  await clearLocalDisclaimerAccepted();
  return true;
}
