import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import Card from './Card';
import { theme } from '@/constants/theme';

export function BadgeCard({ title, description }: { title: string; description: string }) {
	return (
		<Card>
			<View style={styles.row}>
				<Text style={styles.emoji}>🏅</Text>
				<View style={{ flex: 1 }}>
					<Text style={styles.title}>{title}</Text>
					<Text style={styles.desc}>{description}</Text>
				</View>
			</View>
		</Card>
	);
}

const styles = StyleSheet.create({
	row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
	emoji: { fontSize: 28 },
	title: { fontSize: 16, fontWeight: '900', color: theme.colors.text },
	desc: { color: theme.colors.muted, marginTop: 4 },
});

export default BadgeCard;