import React from "react";
import { StyleSheet, Text } from "react-native";
import Card from "../../components/cards/Card";
import AppHeader from "../../components/layout/AppHeader";
import Screen from "../../components/layout/Screen";
import { theme } from "../../constants/theme";

export default function DisclaimerScreen() {
  return (
    <Screen>
      <AppHeader title="Medical Disclaimer" subtitle="Important safety information" back />

      <Card>
        <Text style={styles.title}>Eye Dry is not medical care.</Text>
        <Text style={styles.body}>
          Eye Dry is for education and tracking only. It does not provide medical advice, diagnosis, or treatment. Always talk to your eye doctor or optometrist about symptoms, treatments, medications, or changes to your care routine.
        </Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...theme.typography.subheading, marginBottom: 8 },
  body: { ...theme.typography.body },
});