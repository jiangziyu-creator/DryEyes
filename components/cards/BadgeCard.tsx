import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { theme } from "../../constants/theme";
import Card from "./Card";

type Props = {
  title: string;
  description?: string;
  unlocked?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
};

export default function BadgeCard({
  title,
  description,
  unlocked = false,
  icon = "ribbon-outline",
}: Props) {
  return (
    <Card style={[styles.card, !unlocked && styles.locked]}>
      <View style={[styles.iconWrap, unlocked && styles.unlocked]}>
        <Ionicons
          name={unlocked ? icon : "lock-closed-outline"}
          size={22}
          color={unlocked ? theme.colors.primary : theme.colors.muted}
        />
      </View>
      <Text style={styles.title}>{title}</Text>
      {!!description && <Text style={styles.description}>{description}</Text>}
    </Card>
  );
}

export { BadgeCard };

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    minHeight: 136,
    justifyContent: "center",
  },
  locked: {
    opacity: 0.58,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 17,
    backgroundColor: theme.colors.surfaceSoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  unlocked: {
    backgroundColor: theme.colors.surfaceBlue,
  },
  title: {
    ...theme.typography.label,
    textAlign: "center",
  },
  description: {
    ...theme.typography.small,
    textAlign: "center",
    marginTop: 4,
  },
});