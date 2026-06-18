import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '@/constants/theme';

type Props = {
  clinic?: string;
  patient?: string;
  subtitle?: string;
  onShare?: () => void;
};

export default function DoctorHeader({ clinic = 'DryEyes Clinic', patient, subtitle, onShare }: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.leftRow}>
        <View style={styles.iconWrap}>
          <Ionicons name="medkit-outline" size={20} color={theme.colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.clinic}>{clinic}</Text>
          <Text style={styles.title}>{patient ?? 'Your progress'}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      </View>

      <Pressable style={styles.action} onPress={onShare}>
        <Ionicons name="share-social" size={18} color={theme.colors.primary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: theme.spacing.md,
    paddingBottom: theme.spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomColor: 'rgba(0,0,0,0.04)',
    borderBottomWidth: 1,
  },
  leftRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surfaceSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clinic: {
    color: theme.colors.primary,
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 2,
  },
  title: {
    color: theme.colors.text,
    fontSize: theme.typography.title.fontSize,
    lineHeight: theme.typography.title.lineHeight,
    fontWeight: theme.typography.title.fontWeight,
  },
  subtitle: {
    color: theme.colors.textSoft,
    fontSize: theme.typography.body.fontSize,
    marginTop: 6,
    fontWeight: '600',
  },
  action: {
    padding: theme.spacing.sm,
    borderRadius: theme.radius.md,
  },
});
