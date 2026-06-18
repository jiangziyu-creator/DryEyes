import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "../../constants/theme";

type SymptomSliderProps = {
  label: string;
  value: number;
  onChange: (value: number) => void;
  minLabel?: string;
  maxLabel?: string;
};

export function SymptomSlider({
  label,
  value,
  onChange,
  minLabel = "Low",
  maxLabel = "High",
}: SymptomSliderProps) {
  return (
    <View style={styles.wrap}>
      <View style={styles.top}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}/10</Text>
      </View>

      <View style={styles.dots}>
        {Array.from({ length: 10 }).map((_, index) => {
          const dotValue = index + 1;
          const active = dotValue <= value;
          return (
            <Pressable
              key={dotValue}
              onPress={() => onChange(dotValue)}
              style={[styles.dot, active && styles.dotActive]}
            />
          );
        })}
      </View>

      <View style={styles.bottom}>
        <Text style={styles.helper}>{minLabel}</Text>
        <Text style={styles.helper}>{maxLabel}</Text>
      </View>
    </View>
  );
}

export default SymptomSlider;

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 16,
    marginBottom: 12,
  },
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  label: {
    ...theme.typography.label,
  },
  value: {
    color: theme.colors.primary,
    fontWeight: "900",
  },
  dots: {
    flexDirection: "row",
    gap: 7,
  },
  dot: {
    flex: 1,
    height: 12,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.surfaceSoft,
  },
  dotActive: {
    backgroundColor: theme.colors.primary,
  },
  bottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  helper: {
    ...theme.typography.small,
    fontSize: 11,
  },
});