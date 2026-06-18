import React from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Screen from '@/components/layout/Screen';
import Header from '@/components/layout/Header';
import PrimaryButton from '@/components/buttons/PrimaryButton';
import SecondaryButton from '@/components/buttons/SecondaryButton';
import FadeIn from '@/components/animations/FadeIn';
import { theme } from '@/constants/theme';

export default function Welcome() {
	return (
		<Screen>
			<FadeIn>
				<Header
					title="EyeDry"
					subtitle="A calmer way to remember drops, compresses, symptoms, and dry eye education."
				/>
			</FadeIn>

			<View style={styles.actions}>
				<FadeIn delay={120}>
					<PrimaryButton
						title="Get started"
						onPress={() => router.push('/onboarding/disclaimer')}
					/>
				</FadeIn>

				<FadeIn delay={220}>
					<SecondaryButton
						title="I already have an account"
						onPress={() => router.push('/auth/login')}
					/>
				</FadeIn>
			</View>
		</Screen>
	);
}

const styles = StyleSheet.create({
	actions: {
		marginTop: theme.spacing.lg,
		gap: theme.spacing.sm,
	},
});
