import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import PrimaryButton from "@/components/buttons/PrimaryButton";
import SecondaryButton from "@/components/buttons/SecondaryButton";
import { theme } from "@/constants/theme";
import { supabase } from "@/lib/supabase";

export default function DeleteAccountScreen() {
  const [confirmText, setConfirmText] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleDeleteRequest() {
    if (confirmText.trim().toUpperCase() !== "DELETE") {
      Alert.alert("Confirmation needed", "Type DELETE to confirm.");
      return;
    }

    setLoading(true);

    const { data } = await supabase.auth.getUser();
    const user = data.user;

    if (!user) {
      setLoading(false);
      Alert.alert("Not signed in", "Please sign in again.");
      router.replace("/auth/login");
      return;
    }

    const { error } = await supabase.from("account_deletion_requests").insert({
      user_id: user.id,
      email: user.email,
      status: "requested",
    });

    if (error) {
      setLoading(false);
      Alert.alert("Could not submit request", error.message);
      return;
    }

    await supabase.auth.signOut();
    setLoading(false);

    Alert.alert(
      "Deletion requested",
      "Your deletion request was submitted. You have been signed out. Your account will be deleted after review. If you have any questions, please contact support.",
      [{ text: "OK", onPress: () => router.replace("/auth/login") }]
    );
  }

  return (
    <Screen>
      <Header
        eyebrow="Account"
        title="Delete Account"
        subtitle="Request removal of your EyeDry account and tracking data."
      />

      <View style={styles.warningCard}>
        <Text style={styles.warningTitle}>This is permanent</Text>
        <Text style={styles.warningText}>
          This requests deletion of your profile, treatments, treatment logs,
          symptom logs, and progress history. Some limited records may be kept
          if required for legal, security, or transaction reasons.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Type DELETE to confirm</Text>
        <TextInput
          value={confirmText}
          onChangeText={setConfirmText}
          autoCapitalize="characters"
          placeholder="DELETE"
          placeholderTextColor={theme.colors.muted}
          style={styles.input}
        />

        <PrimaryButton
          title={loading ? "Submitting..." : "Request Account Deletion"}
          onPress={handleDeleteRequest}
          disabled={loading}
        />

        <View style={{ height: 12 }} />

        <SecondaryButton title="Cancel" onPress={() => router.back()} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  warningCard: {
    backgroundColor: theme.colors.dangerSoft,
    borderRadius: theme.radius.xl,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  warningTitle: {
    color: theme.colors.danger,
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 8,
  },
  warningText: {
    color: theme.colors.text,
    fontSize: 15,
    lineHeight: 22,
    fontWeight: "600",
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.xl,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadow,
  },
  label: {
    color: theme.colors.text,
    fontSize: 15,
    fontWeight: "900",
    marginBottom: 8,
  },
  input: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    paddingHorizontal: 14,
    color: theme.colors.text,
    backgroundColor: theme.colors.surface,
    marginBottom: 16,
    fontSize: 16,
  },
});