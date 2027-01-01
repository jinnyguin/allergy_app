import { StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { Host, Button } from "@expo/ui";
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Welcome() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome Screen</Text>
      <Button label="Continue" onPress={async () => {
        router.replace("/(tabs)")
        try {
          await AsyncStorage.setItem('isLoggedIn', 'true');
        } catch (e) {
          //saving error
        }
      }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#25292e",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: "#fff",
    marginBottom: 20,
  },
});