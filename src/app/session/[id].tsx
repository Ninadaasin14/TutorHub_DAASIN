import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { sessions } from '../../data/sessions';

export default function SessionDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const session = sessions.find((s) => String(s.id) === id);

  if (!session) {
    return <Text style={styles.container}>Session not found.</Text>;
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Stack.Screen options={{ title: 'Session Details' }} />
      <Text style={[styles.subject, { color: session.color }]}>{session.subject}</Text>
      <Text>{session.category}</Text>
      <Text>Tutor: {session.tutor}</Text>
      <Text>Schedule: {session.day} {session.start_time} - {session.end_time}</Text>
      <Text>Room: {session.room}</Text>
      <Text>Seats: {session.seats}</Text>
      <Text>{session.description}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 8 },
  subject: { fontSize: 24, fontWeight: 'bold' },
});