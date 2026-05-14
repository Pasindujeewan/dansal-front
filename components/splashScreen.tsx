import { useEffect } from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/vesaklogo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>Dansal</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f97316",
    justifyContent: "center",
    alignItems: "center",
  },

  logo: {
    width: 140,
    height: 140,
  },

  title: {
    marginTop: 20,
    fontSize: 32,
    fontWeight: "bold",
    color: "#ffffff",
  },
});
