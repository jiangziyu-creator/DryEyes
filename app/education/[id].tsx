import { useEffect, useState } from 'react';
import { useLocalSearchParams, router } from 'expo-router';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import Screen from '@/components/layout/Screen';
import Header from '@/components/layout/Header';
import PrimaryButton from '@/components/buttons/PrimaryButton';
import { getEducationById, completeEducationLesson, getCompletedEducationIds } from '@/services/educationService';

export default function Lesson() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lesson = getEducationById(id);
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadProgress() {
      if (!id) return;
      try {
        const completedIds = await getCompletedEducationIds();
        setCompleted(completedIds.includes(id));
      } catch (error: any) {
        Alert.alert('Could not load lesson progress', error.message || 'Try again.');
      } finally {
        setLoading(false);
      }
    }

    loadProgress();
  }, [id]);

  async function handleComplete() {
    if (!id) return;
    try {
      setSaving(true);
      await completeEducationLesson(id);
      setCompleted(true);
      Alert.alert('Marked complete', 'This lesson is now saved as completed.');
    } catch (error: any) {
      Alert.alert('Could not complete lesson', error.message || 'Try again.');
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <Screen scroll={false}>
        <View style={styles.center}>
          <ActivityIndicator color="#000" />
        </View>
      </Screen>
    );
  }

  if (!lesson) {
    return (
      <Screen>
        <Header title="Lesson not found" subtitle="Try another education item." />
      </Screen>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Header title={lesson.title} subtitle={`${lesson.minutes} min read`} />
      <Text style={styles.body}>{lesson.body}</Text>
      <PrimaryButton
        title={completed ? 'Completed' : saving ? 'Saving...' : 'Mark as complete'}
        onPress={handleComplete}
        disabled={completed || saving}
      />
      <Text style={styles.link} onPress={() => router.push('/(tabs)/education')}>
        Back to lessons
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 20, gap: 16 },
  body: { color: '#333', fontSize: 18, lineHeight: 32 },
  link: { color: '#1e88e5', fontWeight: '900', marginTop: 12 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});