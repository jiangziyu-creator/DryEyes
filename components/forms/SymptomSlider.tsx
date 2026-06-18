import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Slider from "@react-native-community/slider";
import { colors } from "@/constants/colors";

type Props = {
  label: string;
  value: number;
  onChange: (value: number) => void;
};

export default function SymptomSlider({ label, value, onChange }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}/10</Text>
      </View>

      <Slider
        minimumValue={0}
        maximumValue={10}
        step={1}
        value={value}
        onValueChange={onChange}
        minimumTrackTintColor={colors.primary}
        maximumTrackTintColor={colors.border}
        thumbTintColor={colors.primary}
      />

      <View style={styles.scale}>
        <Text style={styles.scaleText}>None</Text>
        <Text style={styles.scaleText}>Severe</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
  },
  value: {
    fontSize: 14,
    fontWeight: "800",
    color: colors.primary,
  },
  scale: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  scaleText: {
    fontSize: 12,
    color: colors.muted,
  },
});