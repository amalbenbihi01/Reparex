import { Stack } from 'expo-router';

export default function RepairerLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="request/[id]" />
      <Stack.Screen name="quote/[id]" options={{ presentation: 'modal' }} />
    </Stack>
  );
}
