import FormField from '@/components/FormField';
import { useState } from 'react';
import { View } from 'react-native';

export default function BookSessionScreen() {
  const [studentId, setStudentId] = useState('');

  return (
    <View>
      <FormField label="Student ID" value={studentId} onChangeText={setStudentId} />
    </View>
  );
}