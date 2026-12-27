import { StyleSheet, Text, View } from 'react-native';
import type { TutorSession } from '../types/tutoring';

type Props = {
  session: TutorSession;
};

export function SessionCard({ session }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.subject}>{session.subject}</Text>
      <Text>{session.category} · {session.day} {session.start_time}</Text>
      <Text numberOfLines={2}>{session.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 16,
    margin: 8,
    borderRadius: 12,
  },
  subject: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
