import React from "react";
import { StyleSheet, View } from "react-native";
import { theme } from "@/constants/theme";

type Props = {
  percent: number;
  height?: number;
};

export default function ComplianceBar({ percent, height = 10 }: Props) {
  const safePercent = Math.max(0, Math.min(100, percent));

  return (
    <View style={[styles.track, { height }]}>
      <View style={[styles.fill, { width: `${safePercent}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flex: 1,
    backgroundColor: theme.colors.border,
    borderRadius: theme.radius.pill,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.pill,
  },
});