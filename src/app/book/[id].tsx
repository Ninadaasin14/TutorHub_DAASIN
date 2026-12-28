import FormField from '@/components/FormField';
import { useState } from 'react';
import { Button, View } from 'react-native';

export default function BookSessionScreen(){
  const [studentId, setStudentId] = useState('');
  const [idError, setIdError] = useState('');
  const [topic, setTopic] = useState('');
const [topicError, setTopicError] = useState('');

function handleSubmit() {
  const validId = /^\d{10}$/.test(studentId);
  setIdError(validId ? '' : 'A student ID has exactly 10 digits.');
}

  return (
    <View>
      <FormField label="Student ID" value={studentId} onChangeText={setStudentId} error={idError} keyboardType="number-pad" />
      <Button title="Book" onPress={handleSubmit} />
    </View>
  );
}