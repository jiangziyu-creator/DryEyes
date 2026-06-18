import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import EducationCard from "@/components/cards/EducationCard";
import EmptyState from "@/components/layout/EmptyState";
import { theme } from "@/constants/theme";
import { getEducation, getCompletedEducationIds } from "@/services/educationService";

export default function EducationScreen() {
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const lessons = getEducation();
  const completedCount = completedIds.length;

  useEffect(() => {
    async function loadCompleted() {
      try {
        setLoading(true);
        setCompletedIds(await getCompletedEducationIds());
      } catch (error: any) {
        Alert.alert("Could not load education progress", error.message || "Try again.");
      } finally {
        setLoading(false);
      }
    }

    loadCompleted();
  }, []);

  if (loading) {
    return (
      <Screen scroll={false}>
        <View style={styles.center}>
          <ActivityIndicator color={theme.colors.primary} />
          <Text style={styles.loadingText}>Loading education...</Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <Header
        eyebrow="Learn"
        title="Dry eye education"
        subtitle="Read short lessons and build comfort with your routine."
      />

      <View style={styles.summaryCard}>
        <View>
          <Text style={styles.summaryLabel}>Completed</Text>
          <Text style={styles.summaryNumber}>
            {completedCount} / {lessons.length}
          </Text>
        </View>

        <View style={styles.summaryAction}>
          <Text style={styles.summaryActionText} onPress={() => router.push("/(tabs)/progress")}>View progress</Text>
        </View>
      </View>

      <FlatList
        data={lessons}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const completed = completedIds.includes(item.id);

          return (
            <View style={styles.lessonRow}>
              <EducationCard
                title={item.title}
                minutes={item.minutes}
                onPress={() => router.push(`/education/${item.id}`)}
              />
              {completed && (
                <View style={styles.completedBadge}>
                  <Ionicons name="checkmark" size={14} color="#fff" />
                </View>
              )}
            </View>
          );
        }}
        ItemSeparatorComponent={() => <View style={styles.divider} />}
        ListEmptyComponent={
          <EmptyState
            icon="book-outline"
            title="No lessons available"
            subtitle="Try again later for dry eye care tips."
          />
        }
        contentContainerStyle={styles.list}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center", gap: 10 },
  loadingText: { color: theme.colors.textSoft, fontWeight: "700" },
  summaryCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.xl,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadow,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryLabel: { color: theme.colors.textSoft, fontSize: 13, fontWeight: "800" },
  summaryNumber: { color: theme.colors.primary, fontSize: 34, fontWeight: "900" },
  summaryAction: {
    backgroundColor: theme.colors.primarySoft,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.md,
  },
  summaryActionText: { color: theme.colors.primaryDark, fontWeight: "900" },
  list: { gap: theme.spacing.md },
  lessonRow: { position: "relative" },
  divider: { height: 1, backgroundColor: theme.colors.border },
  completedBadge: {
    position: "absolute",
    top: 16,
    right: 16,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
});
