import React, { useContext, useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { PlayerContext } from "../context/PlayerContext";
import { useRouter } from "expo-router";

export default function Index() {
  const { player, setPlayerName, loading } = useContext(PlayerContext);
  const [name, setName] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (!loading && player.name) {
      router.replace("/home");
    }
  }, [loading]);

  if (loading) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter Your Name</Text>

      <TextInput
        style={styles.input}
        placeholder="Your Name"
        placeholderTextColor="#aaa"
        value={name}
        onChangeText={setName}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          if (name.trim()) {
            setPlayerName(name.trim());
            router.replace("/home");
          }
        }}
      >
        <Text style={styles.buttonText}>Start</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    color: "white",
    marginBottom: 20,
  },
  input: {
    width: "70%",
    backgroundColor: "#1e293b",
    padding: 15,
    borderRadius: 10,
    color: "white",
    marginBottom: 20,
  },
  button: {
    padding: 15,
    backgroundColor: "#38bdf8",
    borderRadius: 10,
    width: "50%",
    alignItems: "center",
  },
  buttonText: {
    color: "#0f172a",
    fontWeight: "bold",
  },
});