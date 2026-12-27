import { Text, View } from 'react-native';
import type { TutorSession } from '../types/tutoring';

type Props = {
  session: TutorSession;
};

export function SessionCard({ session }: Props) {
  return (
    <View>
      <Text>{session.subject}</Text>
    </View>
  );
}
