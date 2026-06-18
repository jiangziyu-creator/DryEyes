import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { theme } from "../../constants/theme";

type Props = {
  eyebrow?: string;
  title: string;
  body?: string;
  icon?: keyof typeof Ionicons.glyphMap;
};

export default function AppHero({
  eyebrow = "Eye Dry",
  title,
  body,
  icon = "water",
}: Props) {
  return (
    <View style={styles.hero}>
      <View style={styles.iconWrap}>
        <Ionicons name={icon} size={26} color={theme.colors.primary} />
      </View>

      <Text style={styles.eyebrow}>{eyebrow.toUpperCase()}</Text>
      <Text style={styles.title}>{title}</Text>
      {!!body && <Text style={styles.body}>{body}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: theme.colors.surfaceBlue,
    borderRadius: theme.radius.xl,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 20,
    marginBottom: 16,
  },
  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: theme.colors.surface,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  eyebrow: {
    ...theme.typography.tiny,
    color: theme.colors.primary,
  },
  title: {
    ...theme.typography.heading,
    marginTop: 5,
  },
  body: {
    ...theme.typography.small,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 7,
  },
});