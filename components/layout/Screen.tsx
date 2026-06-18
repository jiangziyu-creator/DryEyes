import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  ViewProps,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { theme } from "../../constants/theme";

type ScreenProps = ViewProps & {
  children: React.ReactNode;
  scroll?: boolean;
  padded?: boolean;
};

export default function Screen({
  children,
  scroll = true,
  padded = true,
  style,
  ...props
}: ScreenProps) {
  const insets = useSafeAreaInsets();

  const content = (
    <View style={[padded && styles.padded, style]} {...props}>
      {children}
    </View>
  );

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {scroll ? (
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={[
              styles.scrollContent,
              { paddingBottom: 92 + insets.bottom },
            ]}
          >
            {content}
          </ScrollView>
        ) : (
          <View style={[styles.flex, { paddingBottom: insets.bottom }]}>
            {content}
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export { Screen };

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  padded: {
    paddingHorizontal: 16,
    paddingTop: 6,
  },
});