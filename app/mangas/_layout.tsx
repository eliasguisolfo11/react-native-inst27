import { Stack } from 'expo-router';

export default function MangasLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: true, title: 'Mangas' }} />
      <Stack.Screen name="form" options={{ headerShown: true, title: 'Formulario Manga' }} />
    </Stack>
  );
}