import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { theme } from "../../constants/theme";

type ProgressRingProps = {
  percent?: number;
  value?: number;
  size?: number;
  label?: string;
};

export function ProgressRing({
  percent,
  value,
  size = 112,
  label = "Today",
}: ProgressRingProps) {
  const finalValue = Math.max(0, Math.min(100, percent ?? value ?? 0));

  return (
    <View
      style={[
        styles.ring,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: Math.max(8, size * 0.08),
        },
      ]}
    >
      <Text style={styles.percent}>{Math.round(finalValue)}%</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

export default ProgressRing;

const styles = StyleSheet.create({
  ring: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.surfaceBlue,
    alignItems: "center",
    justifyContent: "center",
  },
  percent: {
    color: theme.colors.primary,
    fontSize: 24,
    fontWeight: "900",
  },
  label: {
    ...theme.typography.small,
    fontSize: 11,
  },
});