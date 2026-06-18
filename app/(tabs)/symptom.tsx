import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "../../constants/theme";
import Card from "../../components/cards/Card";;

type Props = {
  title?: string;
  minutes?: number;
  onPress?: () => void;
};

export default function RoutineTimerCard({
  title = "Warm Compress Session",
  minutes = 10,
  onPress,
}: Props) {
  return (
    <Card style={styles.card}>
      <View style={styles.circle}>
        <Text style={styles.time}>{minutes}:00</Text>
        <Text style={styles.remaining}>MINUTES</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.body}>
          Start a calm guided session and log it when complete.
        </Text>

        <Pressable style={styles.button} onPress={onPress}>
          <Ionicons name="play" size={16} color={theme.colors.white} />
          <Text style={styles.buttonText}>Start Session</Text>
        </Pressable>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    gap: 16,
    alignItems: "center",
    marginBottom: 16,
  },
  circle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 7,
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.surfaceBlue,
    alignItems: "center",
    justifyContent: "center",
  },
  time: {
    color: theme.colors.primary,
    fontSize: 20,
    fontWeight: "900",
  },
  remaining: {
    color: theme.colors.muted,
    fontSize: 9,
    fontWeight: "900",
  },
  content: {
    flex: 1,
  },
  title: {
    ...theme.typography.subheading,
  },
  body: {
    ...theme.typography.small,
    marginTop: 5,
    marginBottom: 12,
  },
  button: {
    height: 40,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 7,
  },
  buttonText: {
    color: theme.colors.white,
    fontWeight: "900",
    fontSize: 13,
  },
});