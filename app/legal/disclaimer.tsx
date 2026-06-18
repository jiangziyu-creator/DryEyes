import { Text, StyleSheet } from "react-native";
import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import { theme } from "@/constants/theme";
import { MEDICAL_DISCLAIMER } from "@/constants/legal";

export default function DisclaimerScreen() {
  return (
    <Screen>
      <Header title="Medical Disclaimer" subtitle="EyeDry is not medical care." />

      <Text style={styles.body}>{MEDICAL_DISCLAIMER}</Text>

      <Text style={styles.body}>
        Do not ignore professional medical advice because of anything you read or track in EyeDry.
      </Text>

      <Text style={styles.body}>
        If your symptoms worsen, change suddenly, or include pain, vision loss, discharge, injury, or severe redness, contact a medical professional.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: {
    color: theme.colors.text,
    fontSize: 16,
    lineHeight: 25,
    marginBottom: 18,
  },
});