import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "../../constants/theme";
import Card from "./Card";

type TreatmentCardProps = {
  name?: string;
  title?: string;
  type?: string;
  time?: string;
  subtitle?: string;
  progress?: number;
  completed?: boolean;
  onPress?: () => void;
  onLog?: () => void;
};

export default function TreatmentCard({
  name,
  title,
  type,
  time,
  subtitle,
  progress = 0,
  completed = false,
  onPress,
  onLog,
}: TreatmentCardProps) {
  const displayTitle = title ?? name ?? "Treatment";
  const percent = Math.max(0, Math.min(100, progress));

  return (
    <Pressable onPress={onPress} disabled={!onPress}>
      <Card style={styles.card}>
        <View style={styles.top}>
          <View style={styles.iconWrap}>
            <Ionicons
              name={completed ? "checkmark" : "water"}
              size={22}
              color={completed ? theme.colors.success : theme.colors.primary}
            />
          </View>

          <View style={styles.main}>
            <Text style={styles.title}>{displayTitle}</Text>
            <Text style={styles.meta}>
              {type ?? subtitle ?? "Daily treatment"}
              {time ? ` • ${time}` : ""}
            </Text>
          </View>

          <Pressable
            style={[styles.logButton, completed && styles.logButtonDone]}
            onPress={onLog}
            disabled={!onLog}
          >
            <Text style={[styles.logText, completed && styles.logTextDone]}>
              {completed ? "Done" : "Log"}
            </Text>
          </Pressable>
        </View>

        <View style={styles.barTrack}>
          <View style={[styles.barFill, { width: `${percent}%` }]} />
        </View>
      </Card>
    </Pressable>
  );
}

export { TreatmentCard };

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
  },
  top: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: theme.colors.surfaceBlue,
    alignItems: "center",
    justifyContent: "center",
  },
  main: {
    flex: 1,
  },
  title: {
    ...theme.typography.label,
    fontSize: 16,
  },
  meta: {
    ...theme.typography.small,
    marginTop: 2,
  },
  logButton: {
    height: 34,
    paddingHorizontal: 14,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  logButtonDone: {
    backgroundColor: theme.colors.successSoft,
  },
  logText: {
    color: theme.colors.white,
    fontSize: 12,
    fontWeight: "800",
  },
  logTextDone: {
    color: theme.colors.success,
  },
  barTrack: {
    height: 7,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.surfaceSoft,
    marginTop: 14,
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.primary,
  },
});