import React, { useContext } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { ThemeContext } from "../context/ThemeContext";
import { useRouter } from "expo-router";

export default function Themes() {
  const { theme, changeTheme, allThemes } = useContext(ThemeContext);
  const router = useRouter();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.primary }]}>
        Theme Store
      </Text>

      <ScrollView style={{ width: "100%" }}>
        {allThemes.map(t => (
          <TouchableOpacity
            key={t.name}
            style={[
              styles.themeCard,
              { backgroundColor: t.card, borderColor: t.primary },
            ]}
            onPress={() => changeTheme(t.name)}
          >
            <Text style={{ color: t.text, fontSize: 18 }}>
              {t.name.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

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
    alignItems: "center",
    paddingTop: 50,
  },
  title: {
    fontSize: 26,
    marginBottom: 20,
  },
  themeCard: {
    padding: 20,
    borderWidth: 2,
    borderRadius: 12,
    margin: 10,
    alignItems: "center",
  },
  button: {
    padding: 15,
    borderRadius: 10,
    width: "60%",
    alignItems: "center",
    marginVertical: 20,
  },
});