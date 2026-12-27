import { Link, Stack } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SessionCard } from '../components/SessionCard';
import { sessions } from '../data/sessions';
import type { Category } from '../types/tutoring';
import { filterSessions } from '../utils/filterSessions';

export default function Index() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category | 'All'>('All');
  const categories: (Category | 'All')[] = ['All', 'Programming', 'Math', 'Science', 'Languages', 'Business'];
  const filtered = filterSessions(sessions, query, category);

  return (
    <FlatList
      data={filtered}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <Link
          href={{ pathname: '/session/[id]' as any, params: { id: String(item.id) } }}
          asChild
        >
          <Pressable>
            <SessionCard session={item} />
          </Pressable>
        </Link>
      )}
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={
        <View>
          <Stack.Screen options={{ title: 'Tutoring Sessions' }} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search subject or tutor"
            style={styles.input}
          />
          <View style={styles.chips}>
            {categories.map((c) => {
              const active = c === category;
              return (
                <Pressable
                  key={c}
                  onPress={() => setCategory(c)}
                  style={[styles.chip, active && styles.chipActive]}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                >
                  <Text style={active && styles.chipTextActive}>{c}</Text>
                </Pressable>
              );
            })}
          </View>
          <Text style={styles.count}>
            {filtered.length} {filtered.length === 1 ? 'session' : 'sessions'} this week
          </Text>
        </View>
      }
      ListEmptyComponent={<Text style={styles.count}>No sessions match your search.</Text>}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 12,
    margin: 8,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: 4,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    margin: 4,
    borderRadius: 16,
    backgroundColor: '#e5e7eb',
  },
  chipActive: {
    backgroundColor: '#1e1b4b',
  },
  chipTextActive: {
    color: 'white',
  },
  count: {
    marginHorizontal: 8,
    marginTop: 8,
  },
});