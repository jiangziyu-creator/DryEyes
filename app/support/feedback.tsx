import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, StyleSheet, Text, TextInput } from "react-native";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import Card from "../../components/cards/Card";
import AppHeader from "../../components/layout/AppHeader";
import Screen from "../../components/layout/Screen";
import { theme } from "../../constants/theme";

export default function FeedbackScreen() {
  const [feedback, setFeedback] = useState("");

  function submit() {
    if (!feedback.trim()) {
      Alert.alert("Feedback required", "Please write a short note first.");
      return;
    }

    Alert.alert("Thanks", "Your feedback was saved as a placeholder.");
    router.back();
  }

  return (
    <Screen>
      <AppHeader title="Feedback" subtitle="Help improve Eye Dry" back />

      <Card>
        <Text style={styles.label}>Feedback *</Text>
        <TextInput
          value={feedback}
          onChangeText={setFeedback}
          placeholder="What should we improve?"
          placeholderTextColor={theme.colors.muted}
          multiline
          style={styles.input}
        />
      </Card>

      <PrimaryButton title="Submit Feedback" icon="checkmark" onPress={submit} style={styles.button} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  label: { ...theme.typography.label, marginBottom: 8 },
  input: {
    minHeight: 150,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surfaceSoft,
    padding: 14,
    color: theme.colors.text,
    textAlignVertical: "top",
  },
  button: { marginTop: 16 },
});