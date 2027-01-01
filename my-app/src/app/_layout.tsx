import { useEffect, useState } from "react";
import { Stack, useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function RootLayout() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);

  useEffect(() => {
    let isActive = true;

    const loadLoginStatus = async () => {
      try {
        let value = await AsyncStorage.getItem("isLoggedIn");
        if (value === null) {
          value = "false";
          await AsyncStorage.setItem("isLoggedIn", value);
        }
        if (isActive) {
          setIsLoggedIn(value === "true");
        }
      } catch (error) {
        console.error("Failed to load login status", error);
        if (isActive) {
          setIsLoggedIn(false);
        }
      }
    };

    void loadLoginStatus();
    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    if (isLoggedIn === false) {
      router.replace("/welcome");
    }
  }, [isLoggedIn, router]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="welcome" />
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
