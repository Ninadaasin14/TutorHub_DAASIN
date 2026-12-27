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
      renderItem={({ item }) => <SessionCard session={item} />}
      ListHeaderComponent={
        <View>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search subject or tutor"
          />
          <View style={styles.chips}>
            {categories.map((c) => (
              <Pressable key={c} onPress={() => setCategory(c)}>
                <Text>{c}</Text>
              </Pressable>
            ))}
          </View>
          <Text>{filtered.length} sessions this week</Text>
        </View>
      }
      ListEmptyComponent={<Text>No sessions match your search.</Text>}
    />
  );
}

const styles = StyleSheet.create({
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
});