import React, { useContext } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { PlayerContext } from "../context/PlayerContext";

export default function Home() {
  const router = useRouter();
  const { player } = useContext(PlayerContext);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Welcome, {player?.name}</Text>

      <Text style={styles.section}>🎮 Manual Mode</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/game?mode=manual")}
      >
        <Text style={styles.buttonText}>Play 2 Player</Text>
      </TouchableOpacity>

      <Text style={styles.section}>🤖 Bot Mode</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/game?mode=bot&difficulty=easy")}
      >
        <Text style={styles.buttonText}>Bot - Easy</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/game?mode=bot&difficulty=medium")}
      >
        <Text style={styles.buttonText}>Bot - Medium</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#ef4444" }]}
        onPress={() => router.push("/game?mode=bot&difficulty=hard")}
      >
        <Text style={styles.buttonText}>Bot - Hard (Unbeatable)</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#444" }]}
        onPress={() => router.push("/profile")}
      >
        <Text style={styles.buttonText}>Profile</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#0f172a",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
  },
  title: {
    fontSize: 26,
    color: "#38bdf8",
    marginBottom: 30,
    fontWeight: "bold",
  },
  section: {
    color: "#94a3b8",
    fontSize: 16,
    marginTop: 20,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#38bdf8",
    padding: 15,
    borderRadius: 10,
    width: "75%",
    marginBottom: 15,
    alignItems: "center",
  },
  buttonText: {
    color: "#0f172a",
    fontWeight: "bold",
  },
});