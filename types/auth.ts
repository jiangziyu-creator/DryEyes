export type AuthProfile = {
  id: string;
  email?: string;
  accepted_disclaimer: boolean;
  accepted_disclaimer_at?: string;
  onboarding_complete: boolean;
  created_at?: string;
  updated_at?: string;
};