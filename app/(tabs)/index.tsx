import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";

import { router } from "expo-router";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/vesaklogo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>Dansal</Text>

      <Text style={styles.subtitle}>
        Discover nearby Vesak dansals and explore free food events around you.
      </Text>

      <TouchableOpacity
        style={styles.loginButton}
        onPress={() => router.push("/(tabs)")}
      >
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.registerButton}
        onPress={() => router.push("/(tabs)")}
      >
        <Text style={styles.registerText}>Register</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },

  logo: {
    width: 140,
    height: 140,
    marginBottom: 20,
  },

  title: {
    fontSize: 38,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    color: "#cbd5e1",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 40,
  },

  loginButton: {
    width: "100%",
    backgroundColor: "#f97316",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 16,
  },

  loginText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "600",
  },

  registerButton: {
    width: "100%",
    borderWidth: 2,
    borderColor: "#f97316",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  registerText: {
    color: "#f97316",
    fontSize: 18,
    fontWeight: "600",
  },
});
