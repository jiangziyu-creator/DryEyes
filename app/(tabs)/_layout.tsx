import { Pressable, StyleSheet, Text, View } from "react-native";
import { Slot, router, usePathname } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { theme } from "@/constants/theme";

const tabs = [
  { href: "/(tabs)/home", label: "Today", icon: "water-outline" },
  { href: "/(tabs)/treatments", label: "Treatments", icon: "medical-outline" },
  { href: "/(tabs)/progress", label: "Progress", icon: "analytics-outline" },
  { href: "/(tabs)/education", label: "Learn", icon: "book-outline" },
  { href: "/(tabs)/products", label: "Products", icon: "bag-outline" },
  { href: "/(tabs)/settings", label: "Settings", icon: "settings-outline" },
];

export default function TabLayout() {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Slot />
      </View>

      <View style={[styles.tabBar, { paddingBottom: Math.max(insets.bottom, 10) }]}>
        {tabs.map((tab) => {
          const active = pathname.includes(tab.href.replace("/(tabs)", ""));

          return (
            <Pressable
              key={tab.href}
              onPress={() => router.replace(tab.href as any)}
              style={styles.tabButton}
            >
              <Ionicons
                name={tab.icon as any}
                size={22}
                color={active ? theme.colors.primary : theme.colors.muted}
              />
              <Text style={[styles.tabText, active && styles.tabTextActive]}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
  },
  tabBar: {
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: 8,
    paddingHorizontal: 4,
    flexDirection: "row",
  },
  tabButton: {
    flex: 1,
    minHeight: 56,
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  tabText: {
    color: theme.colors.muted,
    fontSize: 10,
    fontWeight: "800",
  },
  tabTextActive: {
    color: theme.colors.primary,
  },
});