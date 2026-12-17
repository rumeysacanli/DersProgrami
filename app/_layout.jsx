import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#6D28D9' },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Ders Programı' }} />
      <Stack.Screen name="ders/[id]" options={{ title: 'Ders Detayı' }} />
    </Stack>
  );
}