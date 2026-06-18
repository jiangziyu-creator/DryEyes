import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { router } from "expo-router";
import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import PrimaryButton from "@/components/buttons/PrimaryButton";
import SecondaryButton from "@/components/buttons/SecondaryButton";
import { theme } from "@/constants/theme";
import { supabase } from "@/lib/supabase";
import { scheduleTreatmentReminder } from "@/lib/notifications";

const treatmentTypes = [
  "Eye drops",
  "Gel drops",
  "Warm compress",
  "Lid wipes",
  "Sleep mask",
  "Other",
];

const scheduleOptions = ["Daily", "Twice daily", "Three times daily", "As needed"];

const defaultTimes = {
  Daily: ["08:00"],
  "Twice daily": ["08:00", "20:00"],
  "Three times daily": ["08:00", "14:00", "20:00"],
  "As needed": [],
};

export default function AddTreatmentScreen() {
  const [name, setName] = useState("");
  const [type, setType] = useState("Eye drops");
  const [schedule, setSchedule] = useState("Daily");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSave() {
    if (!name.trim()) {
      Alert.alert("Name needed", "Add a treatment name first.");
      return;
    }

    setLoading(true);

    const { data: userData, error: userError } = await supabase.auth.getUser();

    if (userError || !userData.user) {
      setLoading(false);
      Alert.alert("Not signed in", "Please log in before adding treatments.");
      router.replace("/auth/login");
      return;
    }

    const times = defaultTimes[schedule as keyof typeof defaultTimes];

    const { data, error } = await supabase
      .from("treatments")
      .insert({
        user_id: userData.user.id,
        name: name.trim(),
        type,
        frequency: schedule,
        custom_times: times,
        notes: notes.trim() || null,
        is_active: true,
      })
      .select()
      .single();

    if (error) {
      setLoading(false);
      Alert.alert("Could not save treatment", error.message);
      return;
    }

    if (data && times.length > 0) {
      for (const time of times) {
        const [hour, minute] = time.split(":").map(Number);
        await scheduleTreatmentReminder(data.id, name.trim(), hour, minute);
      }
    }

    setLoading(false);
    Alert.alert("Treatment added", "Your treatment was saved.", [
      { text: "OK", onPress: () => router.replace("/(tabs)/treatments") },
    ]);
  }

  return (
    <Screen>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <Header
          title="Add treatment"
          subtitle="Add drops, gel, warm compresses, lid wipes, or another routine."
        />

        <View style={styles.card}>
          <Text style={styles.label}>Treatment name</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Example: Refresh drops"
            placeholderTextColor={theme.colors.muted}
            style={styles.input}
          />

          <Text style={styles.label}>Type</Text>
          <View style={styles.chipWrap}>
            {treatmentTypes.map((item) => (
              <Pressable
                key={item}
                onPress={() => setType(item)}
                style={[styles.chip, type === item && styles.chipActive]}
              >
                <Text style={[styles.chipText, type === item && styles.chipTextActive]}>
                  {item}
                </Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.label}>Schedule</Text>
          <View style={styles.chipWrap}>
            {scheduleOptions.map((item) => (
              <Pressable
                key={item}
                onPress={() => setSchedule(item)}
                style={[styles.chip, schedule === item && styles.chipActive]}
              >
                <Text style={[styles.chipText, schedule === item && styles.chipTextActive]}>
                  {item}
                </Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.helper}>
            {schedule === "As needed"
              ? "No reminders will be scheduled."
              : `Reminder time${
                  defaultTimes[schedule as keyof typeof defaultTimes].length > 1 ? "s" : ""
                }: ${defaultTimes[schedule as keyof typeof defaultTimes].join(", ")}`}
          </Text>

          <Text style={styles.label}>Notes optional</Text>
          <TextInput
            value={notes}
            onChangeText={setNotes}
            placeholder="Example: Use before contacts"
            placeholderTextColor={theme.colors.muted}
            style={[styles.input, styles.textArea]}
            multiline
          />

          <PrimaryButton
            title={loading ? "Saving..." : "Save treatment"}
            onPress={handleSave}
            disabled={loading}
          />

          <View style={{ height: 12 }} />

          <SecondaryButton title="Cancel" onPress={() => router.back()} />
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    ...theme.shadow,
  },
  label: {
    color: theme.colors.text,
    fontSize: 15,
    fontWeight: "700",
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
  },
  textArea: {
    minHeight: 90,
    paddingTop: 14,
    textAlignVertical: "top",
    marginBottom: 18,
  },
  chipWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 8,
  },
  chip: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: theme.colors.surface,
  },
  chipActive: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primarySoft,
  },
  chipText: {
    color: theme.colors.text,
    fontWeight: "600",
  },
  chipTextActive: {
    color: theme.colors.primary,
  },
  helper: {
    color: theme.colors.muted,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 8,
  },
});