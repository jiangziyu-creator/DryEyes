import { router } from "expo-router";
import React, { useState } from "react";
import { Alert } from "react-native";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import AppHeader from "../../components/layout/AppHeader";
import Screen from "../../components/layout/Screen";
import SymptomSlider from "../../components/forms/SymptomSlider";

export default function SymptomSurveyScreen() {
  const [dryness, setDryness] = useState(4);
  const [burning, setBurning] = useState(3);
  const [screen, setScreen] = useState(5);

  function save() {
    Alert.alert("Saved", "Your symptom check was saved for today.");
    router.replace("/(tabs)/symptom");
  }

  return (
    <Screen>
      <AppHeader title="Daily Symptom Check" subtitle="Takes less than a minute" back />

      <SymptomSlider label="Dryness" value={dryness} onChange={setDryness} minLabel="Hydrated" maxLabel="Very dry" />
      <SymptomSlider label="Burning or irritation" value={burning} onChange={setBurning} minLabel="None" maxLabel="Severe" />
      <SymptomSlider label="Screen discomfort" value={screen} onChange={setScreen} minLabel="Fine" maxLabel="Hard to focus" />

      <PrimaryButton title="Save Daily Progress" icon="checkmark" onPress={save} />
    </Screen>
  );
}