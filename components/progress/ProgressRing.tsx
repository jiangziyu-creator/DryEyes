import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "@/constants/colors";

type Props = {
  progress: number;
  size?: number;
  strokeWidth?: number;
};

export default function ProgressRing({ progress, size = 90, strokeWidth = 8 }: Props) {
  const safeProgress = Math.max(0, Math.min(100, progress));

  return (
    <View
      style={[
        styles.outer,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: strokeWidth,
        },
      ]}
    >
      <Text style={styles.percent}>{safeProgress}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    borderColor: colors.primary,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  percent: {
    color: colors.primary,
    fontWeight: "900",
    fontSize: 18,
  },
});