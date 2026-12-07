import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { FONTS } from '@/ui/kit';
import { C } from '@/ui/theme';

export default function RootLayout() {
  // Hold the first frame until Archivo is in, so text never flashes in the system font. If the
  // files fail to load the app still opens, in the system font.
  const [loaded, error] = useFonts(FONTS);
  if (!loaded && !error) return null;

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: C.bg }, animation: 'slide_from_right' }} />
    </SafeAreaProvider>
  );
}
