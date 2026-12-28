import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { getSessionById } from '../../services/sessionService';
import { useBookingStore } from '../../store/bookingStore';

export default function SessionDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const session = getSessionById(id);
  const bookings = useBookingStore((s) => s.bookings);
  const addBooking = useBookingStore((s) => s.addBooking);
  const [studentId, setStudentId] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');

  if (!session) {
    return <Text style={styles.container}>Session not found.</Text>;
  }

  const booking = bookings.find((b) => b.session_id === session.id);

  function handleBook() {
    if (!studentId.trim() || !topic.trim()) {
      setMessage('Please enter your student ID and topic.');
      return;
    }
    addBooking({ session_id: session!.id, student_id: studentId.trim(), topic: topic.trim() });
    setMessage('');
  }

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Stack.Screen options={{ title: 'Session Details' }} />
      <Text style={[styles.subject, { color: session.color }]}>{session.subject}</Text>
      <Text>{session.category}</Text>
      <Text>Tutor: {session.tutor}</Text>
      <Text>Schedule: {session.day} {session.start_time} - {session.end_time}</Text>
      <Text>Room: {session.room}</Text>
      <Text>Seats: {session.seats}</Text>
      <Text>{session.description}</Text>

      {booking ? (
        <>
          <Text style={styles.heading}>You booked this session</Text>
          <Text>Student ID: {booking.student_id}</Text>
          <Text>Topic: {booking.topic}</Text>
        </>
      ) : (
                <Pressable
          style={styles.button}
                    onPress={() => router.push({ pathname: '/book/[id]', params: { id: session.id } })}
        >
                    <Text style={styles.buttonText}>Book this session</Text>
        </Pressable>
      )}
        </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 8 },
  subject: { fontSize: 24, fontWeight: 'bold' },
  heading: { fontSize: 18, fontWeight: 'bold', marginTop: 16 },
  input: { backgroundColor: 'white', borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, padding: 12 },
  button: { backgroundColor: '#1e1b4b', borderRadius: 8, padding: 14, alignItems: 'center' },
  buttonText: { color: 'white', fontWeight: 'bold' },
});