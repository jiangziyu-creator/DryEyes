import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { Alert, StyleSheet, Text, TextInput } from "react-native";
import PrimaryButton from "../../../components/buttons/PrimaryButton";
import SecondaryButton from "../../../components/buttons/SecondaryButton";
import Card from "../../../components/cards/Card";
import AppHeader from "../../../components/layout/AppHeader";
import Screen from "../../../components/layout/Screen";
import { theme } from "../../../constants/theme";

export default function EditTreatmentScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [name, setName] = useState("Artificial Tears");

  function save() {
    if (!name.trim()) {
      Alert.alert("Name required", "Please enter a treatment name.");
      return;
    }
    router.replace(`/treatments/${id ?? "sample"}`);
  }

  return (
    <Screen>
      <AppHeader title="Edit Treatment" subtitle="Update your routine" back />

      <Card>
        <Text style={styles.label}>Treatment name</Text>
        <TextInput value={name} onChangeText={setName} style={styles.input} />

        <Text style={styles.label}>Reminder note</Text>
        <TextInput
          placeholder="Example: Use after breakfast"
          placeholderTextColor={theme.colors.muted}
          style={[styles.input, styles.textArea]}
          multiline
        />
      </Card>

      <PrimaryButton title="Save Changes" icon="checkmark" onPress={save} style={styles.button} />
      <SecondaryButton
        title="Delete Treatment"
        icon="trash-outline"
        onPress={() => {
          Alert.alert("Delete treatment?", "This can be added again later.", [
            { text: "Cancel", style: "cancel" },
            { text: "Delete", style: "destructive", onPress: () => router.replace("/(tabs)/treatments") },
          ]);
        }}
        style={styles.delete}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  label: {
    ...theme.typography.label,
    marginBottom: 8,
    marginTop: 8,
  },
  input: {
    minHeight: 52,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surfaceSoft,
    paddingHorizontal: 14,
    color: theme.colors.text,
    fontSize: 16,
    marginBottom: 14,
  },
  textArea: {
    minHeight: 110,
    paddingTop: 14,
    textAlignVertical: "top",
  },
  button: {
    marginTop: 16,
  },
  delete: {
    marginTop: 10,
    borderColor: theme.colors.dangerSoft,
  },
});