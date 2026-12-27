import { FlatList } from 'react-native';
import { SessionCard } from '../components/SessionCard';
import { sessions } from '../data/sessions';

export default function Index() {
  return (
    <FlatList
      data={sessions}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <SessionCard session={item} />}
    />
  );
}