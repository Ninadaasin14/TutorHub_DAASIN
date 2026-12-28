import FormField from '@/components/FormField';
import { getSessionById } from '@/services/sessionService';
import { useBookingStore } from '@/store/bookingStore';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Button, View } from 'react-native';

export default function BookSessionScreen(){
  const [studentId, setStudentId] = useState('');
  const [idError, setIdError] = useState('');
  const [topic, setTopic] = useState('');
  const [topicError, setTopicError] = useState('');
  const { id } = useLocalSearchParams<{ id: string }>();             
  const session = getSessionById(id);                                
  const addBooking = useBookingStore((s) => s.addBooking);           

function handleSubmit() {
    const validId = /^\d{10}$/.test(studentId);
    setIdError(validId ? '' : 'A student ID has exactly 10 digits.');
    const validTopic = topic.trim().length >= 5;
    setTopicError(validTopic ? '' : 'Describe the topic in at least 5 characters.');
    if (!validId || !validTopic || !session) return;                 // BAG-O
    addBooking({ session_id: session.id, student_id: studentId, topic: topic.trim() }); //
    router.back();                                                   
  }
    return (
    <View>
      <FormField label="Student ID" value={studentId} onChangeText={setStudentId} error={idError} keyboardType="number-pad" />
      <FormField label="Topic" value={topic} onChangeText={setTopic} error={topicError} />
      <Button title="Book" onPress={handleSubmit} />
    </View>
  );
}