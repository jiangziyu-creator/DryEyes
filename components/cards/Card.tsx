import React from "react";
import { StyleSheet, View, ViewProps } from "react-native";
import { theme } from "../../constants/theme";

type Props = ViewProps & {
  soft?: boolean;
};

export default function Card({ style, children, soft = false, ...props }: Props) {
  return (
    <View style={[styles.card, soft && styles.soft, style]} {...props}>
      {children}
    </View>
  );
}

export { Card };

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.xl,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 16,
    marginBottom: 12,
    ...theme.shadow.card,
  },
  soft: {
    backgroundColor: theme.colors.surfaceSoft,
    shadowOpacity: 0,
    elevation: 0,
  },
});