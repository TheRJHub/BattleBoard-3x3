import React, { useContext } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { ThemeContext } from "../context/ThemeContext";
import { useRouter } from "expo-router";

export default function Settings() {
  const { theme } = useContext(ThemeContext);
  const router = useRouter();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.primary }]}>Settings</Text>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: theme.card }]}
        onPress={() => router.push("/themes")}
      >
        <Text style={{ color: theme.text }}>Theme Store</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: theme.primary }]}
        onPress={() => router.replace("/home")}
      >
        <Text style={{ color: theme.background }}>Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 26,
    marginBottom: 30,
  },
  button: {
    padding: 15,
    borderRadius: 10,
    width: "60%",
    alignItems: "center",
    marginBottom: 15,
  },
});