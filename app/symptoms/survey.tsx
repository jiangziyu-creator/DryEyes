import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { router } from "expo-router";
import { saveSymptomSurvey } from "@/services/symptomService";
import SymptomSlider from "@/components/forms/SymptomSlider";
import PrimaryButton from "@/components/buttons/PrimaryButton";
import { colors } from "@/constants/colors";

export default function SymptomSurveyScreen() {
  const [dryness, setDryness] = useState(5);
  const [burning, setBurning] = useState(5);
  const [redness, setRedness] = useState(5);
  const [lightSensitivity, setLightSensitivity] = useState(5);
  const [blurryVision, setBlurryVision] = useState(5);
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    try {
      setSaving(true);
      await saveSymptomSurvey({
        dryness,
        burning,
        redness,
        light_sensitivity: lightSensitivity,
        blurry_vision: blurryVision,
        notes,
      });
      router.back();
    } catch (error: any) {
      Alert.alert("Could not save survey", error.message ?? "Try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Daily symptom check</Text>
      <Text style={styles.subtitle}>
        Track how your eyes feel today. EyeDry is for education and tracking only,
        not medical advice.
      </Text>

      <SymptomSlider label="Dryness" value={dryness} onChange={setDryness} />
      <SymptomSlider label="Burning" value={burning} onChange={setBurning} />
      <SymptomSlider label="Redness" value={redness} onChange={setRedness} />
      <SymptomSlider
        label="Light sensitivity"
        value={lightSensitivity}
        onChange={setLightSensitivity}
      />
      <SymptomSlider
        label="Blurry vision"
        value={blurryVision}
        onChange={setBlurryVision}
      />

      <View style={styles.notesCard}>
        <Text style={styles.notesLabel}>Notes</Text>
        <TextInput
          value={notes}
          onChangeText={setNotes}
          placeholder="Anything unusual today?"
          placeholderTextColor={colors.muted}
          multiline
          style={styles.notesInput}
        />
      </View>

      <PrimaryButton
        title={saving ? "Saving..." : "Save symptom check"}
        onPress={handleSave}
        disabled={saving}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, gap: 16 },
  title: { fontSize: 28, fontWeight: "800", color: colors.text },
  subtitle: { fontSize: 15, color: colors.muted, lineHeight: 22 },
  notesCard: {
    backgroundColor: colors.card,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  notesLabel: {
    fontWeight: "800",
    marginBottom: 8,
    color: colors.text,
  },
  notesInput: {
    minHeight: 90,
    textAlignVertical: "top",
    color: colors.text,
  },
});