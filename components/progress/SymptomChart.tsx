import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { theme } from "../../constants/theme";
import Card from "../cards/Card";

type Point = {
  label?: string;
  value: number;
};

type SymptomChartProps = {
  data?: Point[] | number[];
  title?: string;
};

export function SymptomChart({
  data = [2, 4, 3, 5, 4, 6, 3],
  title = "Symptom trend",
}: SymptomChartProps) {
  const points = data.map((item) =>
    typeof item === "number" ? { value: item } : item
  );
  const max = Math.max(...points.map((p) => p.value), 1);

  return (
    <Card>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.chart}>
        {points.map((point, index) => {
          const height = 22 + (point.value / max) * 80;
          return (
            <View key={`${point.label ?? "day"}-${index}`} style={styles.barWrap}>
              <View style={[styles.bar, { height }]} />
              <Text style={styles.label}>{point.label ?? `D${index + 1}`}</Text>
            </View>
          );
        })}
      </View>
    </Card>
  );
}

export default SymptomChart;

const styles = StyleSheet.create({
  title: {
    ...theme.typography.label,
    marginBottom: 14,
  },
  chart: {
    height: 140,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 8,
  },
  barWrap: {
    flex: 1,
    alignItems: "center",
  },
  bar: {
    width: "70%",
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.primary,
  },
  label: {
    fontSize: 10,
    color: theme.colors.muted,
    fontWeight: "700",
    marginTop: 6,
  },
});