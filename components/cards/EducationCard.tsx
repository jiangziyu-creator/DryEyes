import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "../../constants/theme";
import Card from "./Card";

type EducationCardProps = {
  title: string;
  description?: string;
  category?: string;
  readTime?: string;
  completed?: boolean;
  onPress?: () => void;
};

export default function EducationCard({
  title,
  description,
  category = "Education",
  readTime = "2 min read",
  completed = false,
  onPress,
}: EducationCardProps) {
  return (
    <Pressable onPress={onPress} disabled={!onPress}>
      <Card style={styles.card}>
        <View style={styles.row}>
          <View style={styles.iconWrap}>
            <Ionicons name="book-outline" size={22} color={theme.colors.primary} />
          </View>

          <View style={styles.content}>
            <Text style={styles.category}>{category.toUpperCase()}</Text>
            <Text style={styles.title}>{title}</Text>
            {!!description && <Text style={styles.description}>{description}</Text>}
            <Text style={styles.readTime}>{readTime}</Text>
          </View>

          {completed && (
            <Ionicons name="checkmark-circle" size={22} color={theme.colors.success} />
          )}
        </View>
      </Card>
    </Pressable>
  );
}

export { EducationCard };

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
  iconWrap: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: theme.colors.surfaceBlue,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    flex: 1,
  },
  category: {
    ...theme.typography.tiny,
    color: theme.colors.primary,
  },
  title: {
    ...theme.typography.label,
    fontSize: 16,
    marginTop: 3,
  },
  description: {
    ...theme.typography.small,
    marginTop: 5,
  },
  readTime: {
    ...theme.typography.small,
    color: theme.colors.primary,
    marginTop: 8,
    fontWeight: "800",
  },
});