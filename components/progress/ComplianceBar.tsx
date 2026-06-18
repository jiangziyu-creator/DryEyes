import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { theme } from "../../constants/theme";

type ComplianceBarProps = {
  percent?: number;
  value?: number;
  label?: string;
};

export function ComplianceBar({
  percent,
  value,
  label = "Compliance",
}: ComplianceBarProps) {
  const finalValue = Math.max(0, Math.min(100, percent ?? value ?? 0));

  return (
    <View>
      <View style={styles.top}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.percent}>{Math.round(finalValue)}%</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${finalValue}%` }]} />
      </View>
    </View>
  );
}

export default ComplianceBar;

const styles = StyleSheet.create({
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  label: {
    ...theme.typography.small,
    fontWeight: "800",
  },
  percent: {
    color: theme.colors.primary,
    fontWeight: "900",
  },
  track: {
    height: 10,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.surfaceSoft,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.primary,
  },
});