import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { theme } from "../../constants/theme";
import Card from "./Card";

type Props = {
  label: string;
  value: string;
  helper?: string;
  icon?: keyof typeof Ionicons.glyphMap;
};

export default function MetricCard({
  label,
  value,
  helper,
  icon = "analytics-outline",
}: Props) {
  return (
    <Card style={styles.card}>
      <View style={styles.icon}>
        <Ionicons name={icon} size={19} color={theme.colors.primary} />
      </View>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
      {!!helper && <Text style={styles.helper}>{helper}</Text>}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    minHeight: 126,
  },
  icon: {
    width: 36,
    height: 36,
    borderRadius: 14,
    backgroundColor: theme.colors.surfaceBlue,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  value: {
    color: theme.colors.text,
    fontSize: 24,
    fontWeight: "900",
  },
  label: {
    color: theme.colors.text,
    fontSize: 13,
    fontWeight: "800",
    marginTop: 2,
  },
  helper: {
    ...theme.typography.small,
    fontSize: 11,
    marginTop: 3,
  },
});