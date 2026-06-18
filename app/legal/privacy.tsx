import { Text, StyleSheet } from "react-native";
import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import { theme } from "@/constants/theme";

export default function PrivacyScreen() {
  return (
    <Screen>
      <Header title="Privacy Policy" subtitle="How EyeDry handles your information." />

      <Text style={styles.body}>
        EyeDry stores account, treatment, reminder, symptom, and progress data so you can track your dry eye care routine.
      </Text>

      <Text style={styles.body}>
        EyeDry does not connect to doctor offices, insurance systems, or medical records. EyeDry is for education and personal tracking only.
      </Text>

      <Text style={styles.body}>
        We do not sell personal health tracking data. Product links may use affiliate tracking, but affiliate links do not change your app experience.
      </Text>

      <Text style={styles.body}>
        You can request account deletion from Settings. Deleting your account should remove your profile and related tracking data.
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