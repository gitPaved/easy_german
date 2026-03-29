// app/_layout.tsx
import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import { useColorScheme } from "react-native";

export default function Layout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack>
        {/* Tabs comme écran principal */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        {/* Exercise comme écran hors tab pour navigation via router.push("/exercise") */}
        <Stack.Screen
          name="exercise"
          options={{
            title: "Exercice",
            headerBackTitle: "Retour",
            headerShown: true,
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}