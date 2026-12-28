import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

type Props = TextInputProps & {
  label: string;
  error?: string;
};

export default function FormField({ label, error, ...inputProps }: Props) {
  return (
    <View>
      <Text>{label}</Text>
      <TextInput style={[styles.input, error ? styles.inputError : null]} {...inputProps} />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  input: { borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 8, padding: 10 },
  inputError: { borderColor: '#DC2626' },
  error: { color: '#DC2626' },
});