import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import type { ColorValue } from "react-native";
import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { theme } from "../../constants/theme";

function TabIcon({
  name,
  color,
  size,
}: {
  name: keyof typeof Ionicons.glyphMap;
  color: ColorValue;
  size: number;
}) {
  return <Ionicons name={name} color={String(color)} size={size} />;
}

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const bottom = Math.max(insets.bottom, Platform.OS === "ios" ? 8 : 4);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.tabInactive,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: "800",
          marginTop: -2,
        },
        tabBarIconStyle: {
          marginTop: 3,
        },
        tabBarStyle: {
          height: 56 + bottom,
          paddingTop: 5,
          paddingBottom: bottom,
          backgroundColor: theme.colors.surface,
          borderTopWidth: 1,
          borderTopColor: theme.colors.border,
          elevation: Platform.OS === "android" ? 8 : 0,
        },
      }}
    >
      <Tabs.Screen name="home" options={{ title: "Home", tabBarIcon: (p) => <TabIcon name="home-outline" {...p} /> }} />
      <Tabs.Screen name="treatments" options={{ title: "Treat", tabBarIcon: (p) => <TabIcon name="medical-outline" {...p} /> }} />
      <Tabs.Screen name="symptom" options={{ title: "Symptoms", tabBarIcon: (p) => <TabIcon name="pulse-outline" {...p} /> }} />
      <Tabs.Screen name="progress" options={{ title: "Progress", tabBarIcon: (p) => <TabIcon name="stats-chart-outline" {...p} /> }} />
      <Tabs.Screen name="education" options={{ title: "Learn", tabBarIcon: (p) => <TabIcon name="book-outline" {...p} /> }} />
      <Tabs.Screen name="products" options={{ href: null }} />
      <Tabs.Screen name="settings" options={{ title: "Profile", tabBarIcon: (p) => <TabIcon name="person-outline" {...p} /> }} />
    </Tabs>
  );
}