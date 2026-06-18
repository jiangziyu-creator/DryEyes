import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, View } from "react-native";
import { Link, router } from "expo-router";
import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import PrimaryButton from "@/components/buttons/PrimaryButton";
import SecondaryButton from "@/components/buttons/SecondaryButton";
import { theme } from "@/constants/theme";
import { supabase } from "@/lib/supabase";
import { requireText, validEmail } from "@/utils/validation";

export default function SignupScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignup() {
    let cleanEmail: string;

    try {
      cleanEmail = requireText(email, "Email").toLowerCase();
      requireText(password, "Password");
    } catch (error: any) {
      Alert.alert("Missing info", error.message);
      return;
    }

    if (!validEmail(cleanEmail)) {
      Alert.alert("Invalid email", "Enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Password too short", "Use at least 6 characters.");
      return;
    }

    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email: cleanEmail,
      password,
    });

    setLoading(false);

    if (error) {
      const message = error.message.toLowerCase();

      if (
        message.includes("already") ||
        message.includes("registered") ||
        message.includes("exists")
      ) {
        Alert.alert(
          "Email already used",
          "This email already has an EyeDry account. Please log in instead.",
          [{ text: "Go to Login", onPress: () => router.replace("/auth/login") }]
        );
        return;
      }

      Alert.alert("Could not create account", error.message);
      return;
    }

    const identities = data.user?.identities;

    if (identities && identities.length === 0) {
      Alert.alert(
        "Email already used",
        "This email already has an EyeDry account. Please log in instead.",
        [{ text: "Go to Login", onPress: () => router.replace("/auth/login") }]
      );
      return;
    }

    Alert.alert(
      "Check your email",
      "We sent a confirmation link. Confirm your email, then log in.",
      [{ text: "OK", onPress: () => router.replace("/auth/login") }]
    );
  }

  return (
    <Screen>
      <Header
        eyebrow="Create account"
        title="Start tracking your treatments"
        subtitle="Create your EyeDry account to save treatments, symptoms, and progress."
      />

      <View style={styles.card}>
        <Text style={styles.label}>Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          placeholder="you@example.com"
          placeholderTextColor={theme.colors.muted}
          style={styles.input}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="At least 6 characters"
          placeholderTextColor={theme.colors.muted}
          style={styles.input}
        />

        <PrimaryButton
          title={loading ? "Creating..." : "Create Account"}
          onPress={handleSignup}
          disabled={loading}
        />

        <View style={{ height: 12 }} />

        <SecondaryButton
          title="Already have an account? Log in"
          onPress={() => router.replace("/auth/login")}
        />
      </View>

      <Text style={styles.disclaimer}>
        EyeDry is for education and tracking only. It does not provide medical
        advice, diagnosis, or treatment.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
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
    marginTop: 12,
  },
  input: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    paddingHorizontal: 14,
    color: theme.colors.text,
    backgroundColor: theme.colors.surface,
    fontSize: 16,
    marginBottom: 12,
  },
  disclaimer: {
    color: theme.colors.textSoft,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 18,
    textAlign: "center",
    fontWeight: "600",
  },
});