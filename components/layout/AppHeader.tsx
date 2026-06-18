import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '@/constants/theme';

type Props = {
  title?: string;
  onAvatarPress?: () => void;
};

export default function AppHeader({ title = 'EyeDry', onAvatarPress }: Props) {
    return (
      <SafeAreaView edges={['top']} style={styles.safe}>
        <View style={styles.wrap}>
          <View>
            <Text style={styles.brand}>EyeDry</Text>
            <Text style={styles.tag}>Personal dry eye tracker</Text>
          </View>

          <Pressable onPress={onAvatarPress} style={styles.avatar}>
            <Ionicons name="person-circle" size={36} color={theme.colors.primary} />
          </Pressable>
        </View>
      </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safe: {
      backgroundColor: theme.colors.background,
    },
    wrap: {
      paddingHorizontal: theme.spacing.lg,
      paddingVertical: theme.spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
      backgroundColor: theme.colors.background,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      minHeight: 56,
    },
  brand: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: '900',
  },
  tag: {
    color: theme.colors.textSoft,
    fontSize: 12,
    marginTop: 2,
  },
  avatar: {
    padding: theme.spacing.xs,
  },
});
