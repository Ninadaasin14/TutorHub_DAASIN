import { FlatList, Text } from 'react-native';
import { SessionCard } from '../components/SessionCard';
import { sessions } from '../data/sessions';

export default function Index() {
  return (
    <FlatList
      data={sessions}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <SessionCard session={item} />}
      ListHeaderComponent={<Text>{sessions.length} sessions this week</Text>}
      ListEmptyComponent={<Text>No sessions match your search.</Text>}
    />
  );
}