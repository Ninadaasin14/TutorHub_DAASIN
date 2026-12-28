import { Stack } from "expo-router";

export default function RootLayout() {
    return (
    <Stack>
      <Stack.Screen name="book/[id]" options={{ presentation: 'modal', title: 'Book session' }} />
    </Stack>
  );
}