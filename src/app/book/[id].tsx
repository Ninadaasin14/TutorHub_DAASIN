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
    const validTopic = topic.trim().length >= 5;
  setTopicError(validTopic ? '' : 'Describe the topic in at least 5 characters.');
}

    return (
    <View>
      <FormField label="Student ID" value={studentId} onChangeText={setStudentId} error={idError} keyboardType="number-pad" />
      <FormField label="Topic" value={topic} onChangeText={setTopic} error={topicError} />
      <Button title="Book" onPress={handleSubmit} />
    </View>
  );
}