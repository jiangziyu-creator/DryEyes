import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "../../constants/theme";
import Card from "./Card";

type ProductCardProps = {
  title: string;
  name?: string;
  description?: string;
  price?: string;
  category?: string;
  onPress?: () => void;
};

export function ProductCard({
  title,
  name,
  description,
  price,
  category = "Dry eye care",
  onPress,
}: ProductCardProps) {
  return (
    <Pressable onPress={onPress} disabled={!onPress} style={styles.press}>
      <Card style={styles.card}>
        <View style={styles.imageMock}>
          <Ionicons name="bag-outline" size={28} color={theme.colors.primary} />
        </View>
        <Text style={styles.category}>{category.toUpperCase()}</Text>
        <Text style={styles.title}>{name ?? title}</Text>
        {!!description && <Text style={styles.description}>{description}</Text>}
        <View style={styles.bottom}>
          <Text style={styles.price}>{price ?? "View product"}</Text>
          <Ionicons name="chevron-forward" size={18} color={theme.colors.primary} />
        </View>
      </Card>
    </Pressable>
  );
}

export default ProductCard;

const styles = StyleSheet.create({
  press: {
    flex: 1,
  },
  card: {
    marginBottom: 12,
  },
  imageMock: {
    height: 116,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surfaceBlue,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  category: {
    ...theme.typography.tiny,
    color: theme.colors.primary,
  },
  title: {
    ...theme.typography.label,
    fontSize: 16,
    marginTop: 4,
  },
  description: {
    ...theme.typography.small,
    marginTop: 6,
  },
  bottom: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  price: {
    color: theme.colors.primary,
    fontSize: 14,
    fontWeight: "800",
  },
});