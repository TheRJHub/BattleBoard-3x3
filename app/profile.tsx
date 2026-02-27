import React, { useContext } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { PlayerContext } from "../context/PlayerContext";
import { useRouter } from "expo-router";

export default function Profile() {
  const { player } = useContext(PlayerContext);
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      <Text style={styles.name}>{player.name}</Text>

      <View style={styles.statsBox}>
        <Text style={styles.stat}>Wins: {player.stats.wins}</Text>
        <Text style={styles.stat}>Losses: {player.stats.losses}</Text>
        <Text style={styles.stat}>Draws: {player.stats.draws}</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.replace("/home")}
      >
        <Text style={styles.buttonText}>Back</Text>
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
    fontSize: 26,
    color: "#38bdf8",
    marginBottom: 20,
  },
  name: {
    fontSize: 20,
    color: "white",
    marginBottom: 20,
  },
  statsBox: {
    backgroundColor: "#1e293b",
    padding: 20,
    borderRadius: 10,
    width: "70%",
    alignItems: "center",
  },
  stat: {
    color: "white",
    fontSize: 18,
    marginBottom: 8,
  },
  button: {
    marginTop: 30,
    padding: 15,
    backgroundColor: "#38bdf8",
    borderRadius: 10,
    width: "60%",
    alignItems: "center",
  },
  buttonText: {
    color: "#0f172a",
    fontWeight: "bold",
  },
});