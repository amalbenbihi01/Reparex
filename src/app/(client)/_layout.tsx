import { Stack } from 'expo-router';

export default function ClientLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="create-request" options={{ presentation: 'modal' }} />
      <Stack.Screen name="repairers" />
      <Stack.Screen name="repairer/[id]" />
      <Stack.Screen name="request/[id]" />
    </Stack>
  );
}
