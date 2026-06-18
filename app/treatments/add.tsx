import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import Card from "../../components/cards/Card";
import AppHeader from "../../components/layout/AppHeader";
import Screen from "../../components/layout/Screen";
import { theme } from "../../constants/theme";

const TYPES = ["Drops", "Gel", "Warm Compress", "Lid Wipes", "Sleep Mask", "Medication", "Other"];
const TIMES = ["Morning", "Afternoon", "Evening", "Bedtime"];

export default function AddTreatmentScreen() {
  const [name, setName] = useState("");
  const [type, setType] = useState("Drops");
  const [time, setTime] = useState("Morning");

  function saveTreatment() {
    if (!name.trim()) {
      Alert.alert("Treatment name needed", "Add a name like Artificial Tears or Warm Compress.");
      return;
    }

    router.replace("/(tabs)/treatments");
  }

  return (
    <Screen>
      <AppHeader title="Add Treatment" subtitle="Build your routine" back />

      <Card>
        <Text style={styles.label}>Treatment name</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Artificial Tears"
          placeholderTextColor={theme.colors.muted}
          style={styles.input}
        />

        <Text style={styles.label}>Type</Text>
        <View style={styles.chips}>
          {TYPES.map((item) => (
            <Pressable
              key={item}
              style={[styles.chip, type === item && styles.chipActive]}
              onPress={() => setType(item)}
            >
              <Text style={[styles.chipText, type === item && styles.chipTextActive]}>{item}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>Usual time</Text>
        <View style={styles.chips}>
          {TIMES.map((item) => (
            <Pressable
              key={item}
              style={[styles.chip, time === item && styles.chipActive]}
              onPress={() => setTime(item)}
            >
              <Text style={[styles.chipText, time === item && styles.chipTextActive]}>{item}</Text>
            </Pressable>
          ))}
        </View>
      </Card>

      <PrimaryButton title="Save Treatment" icon="checkmark" onPress={saveTreatment} style={styles.button} />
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
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 14,
  },
  chip: {
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.surfaceSoft,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  chipActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  chipText: {
    color: theme.colors.text,
    fontWeight: "800",
    fontSize: 13,
  },
  chipTextActive: {
    color: theme.colors.white,
  },
  button: {
    marginTop: 16,
  },
});