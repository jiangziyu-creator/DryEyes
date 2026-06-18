import { useCallback, useEffect, useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import PrimaryButton from "@/components/buttons/PrimaryButton";
import SecondaryButton from "@/components/buttons/SecondaryButton";
import { theme } from "@/constants/theme";
import { supabase } from "@/lib/supabase";
import {
  fetchTreatmentById,
  updateTreatment,
} from "@/services/treatmentService";

const treatmentTypes = [
  "Eye drops",
  "Gel drops",
  "Warm compress",
  "Lid wipes",
  "Sleep mask",
  "Other",
];

const scheduleOptions = ["Daily", "Twice daily", "Three times daily", "As needed"];

const defaultTimes: Record<string, string[]> = {
  Daily: ["08:00"],
  "Twice daily": ["08:00", "20:00"],
  "Three times daily": ["08:00", "14:00", "20:00"],
  "As needed": [],
};

export default function EditTreatmentScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [userId, setUserId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [type, setType] = useState("Eye drops");
  const [frequency, setFrequency] = useState("Daily");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  async function loadTreatment() {
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
      router.replace("/auth/login");
      return;
    }

    if (!id) return;

    setUserId(data.user.id);

    try {
      const treatment = await fetchTreatmentById(data.user.id, id);
      setName(treatment.name || "");
      setType(treatment.type || "Eye drops");
      setFrequency(treatment.frequency || "Daily");
      setNotes(treatment.notes || "");
    } catch (error: any) {
      Alert.alert("Could not load treatment", error.message || "Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTreatment();
  }, [id]);

  useFocusEffect(
    useCallback(() => {
      loadTreatment();
    }, [id])
  );

  async function handleSave() {
    if (!userId || !id) return;

    if (!name.trim()) {
      Alert.alert("Name needed", "Add a treatment name.");
      return;
    }

    setSaving(true);

    try {
      await updateTreatment(userId, id, {
        name: name.trim(),
        type,
        frequency,
        custom_times: defaultTimes[frequency],
        notes: notes.trim() || null,
      });

      Alert.alert("Saved ✓", "Treatment updated.", [
        { text: "OK", onPress: () => router.replace(`/treatments/${id}`) },
      ]);
    } catch (error: any) {
      Alert.alert("Could not save", error.message || "Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <Screen>
        <Header title="Edit Treatment" subtitle="Loading treatment..." />
      </Screen>
    );
  }

  return (
    <Screen>
      <Header
        eyebrow="Edit"
        title="Edit Treatment"
        subtitle="Update the treatment name, type, schedule, or notes."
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
              onPress={() => setFrequency(item)}
              style={[styles.chip, frequency === item && styles.chipActive]}
            >
              <Text
                style={[styles.chipText, frequency === item && styles.chipTextActive]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.helper}>
          {frequency === "As needed"
            ? "No daily reminders for as-needed treatments."
            : `Reminder time${
                defaultTimes[frequency].length > 1 ? "s" : ""
              }: ${defaultTimes[frequency].join(", ")}`}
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
          title={saving ? "Saving..." : "Save Treatment"}
          onPress={handleSave}
          disabled={saving}
        />

        <View style={{ height: 12 }} />

        <SecondaryButton title="Cancel" onPress={() => router.back()} />
      </View>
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
  },
  textArea: {
    minHeight: 94,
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
    fontWeight: "800",
  },
  chipTextActive: {
    color: theme.colors.primary,
  },
  helper: {
    color: theme.colors.textSoft,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 8,
    fontWeight: "600",
  },
});