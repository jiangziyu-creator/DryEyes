import { Pressable, StyleSheet, Text, View } from "react-native";
import { Slot, router, usePathname } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { theme } from "@/constants/theme";
import AppHeader from '@/components/layout/AppHeader';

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
      <AppHeader />
      <View style={[styles.content, { paddingBottom: Math.max(insets.bottom, 96) }]}>
        <Slot />
      </View>

      <View style={[styles.tabBar, { left: 12, right: 12, bottom: Math.max(insets.bottom, 12) }]}>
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
                size={active ? 24 : 20}
                color={active ? theme.colors.primary : theme.colors.muted}
                style={active ? styles.iconActive : undefined}
              />
              <View style={[styles.indicator, active && styles.indicatorActive]} />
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
    paddingBottom: 96,
  },
  tabBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 72,
    paddingVertical: 8,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 10,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: -6 },
  },
  tabButton: {
    flex: 1,
    paddingVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  indicator: {
    width: 0,
    height: 6,
    borderRadius: 3,
    marginTop: 6,
    marginBottom: 2,
    backgroundColor: 'transparent',
  },
  indicatorActive: {
    width: 30,
    height: 4,
    backgroundColor: theme.colors.primary,
    borderRadius: 3,
  },
  tabText: {
    color: theme.colors.muted,
    fontSize: 11,
    fontWeight: '800',
  },
  tabTextActive: {
    color: theme.colors.primary,
  },
  iconActive: {
    marginBottom: 2,
  },
});