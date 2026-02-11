import { useColorScheme } from '@/hooks/use-color-scheme';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef } from 'react';
import { Audio } from 'expo-av';
import 'react-native-reanimated';

export const unstable_settings = {
  anchor: '(tabs)',
};

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const sound = useRef<Audio.Sound | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function prepare() {
      try {
        await Audio.setAudioModeAsync({
          playsInSilentModeIOS: true,
          staysActiveInBackground: false,
        });

        const { sound: playbackObject } = await Audio.Sound.createAsync(
          require('@/assets/audio/Tom-Odell-Another-Love.mp3'), 
          {
            shouldPlay: true,
            isLooping: true,
            volume: 0.6,
          }
        );

        if (isMounted) {
          sound.current = playbackObject;
        }

        await new Promise(resolve => setTimeout(resolve, 2000));

      } catch (e) {
        console.log("Startup error:", e);
      } finally {
        await SplashScreen.hideAsync();
      }
    }

    prepare();

    return () => {
      isMounted = false;
      if (sound.current) {
        sound.current.unloadAsync();
      }
    };
  }, []);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>

      <Stack
        screenOptions={{
          headerShown: false,
          statusBarTranslucent: true,
          statusBarBackgroundColor: "transparent",
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
      </Stack>

      <StatusBar translucent backgroundColor="transparent" style="light" />

    </ThemeProvider>
  );
}
