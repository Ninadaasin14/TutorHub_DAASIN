import { useState } from 'react';
import { FlatList, Text, TextInput, View } from 'react-native';
import { SessionCard } from '../components/SessionCard';
import { sessions } from '../data/sessions';
import { filterSessions } from '../utils/filterSessions';

export default function Index() {
  const [query, setQuery] = useState('');
  const filtered = filterSessions(sessions, query, 'All');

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
          <Text>{filtered.length} sessions this week</Text>
        </View>
      }
      ListEmptyComponent={<Text>No sessions match your search.</Text>}
    />
  );
}