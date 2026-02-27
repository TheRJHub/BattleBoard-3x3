import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type ThemeType = {
  name: string;
  background: string;
  card: string;
  text: string;
  primary: string;
};

const themes: ThemeType[] = [
  {
    name: "dark",
    background: "#0f172a",
    card: "#1e293b",
    text: "#ffffff",
    primary: "#38bdf8",
  },
  {
    name: "light",
    background: "#f1f5f9",
    card: "#ffffff",
    text: "#0f172a",
    primary: "#2563eb",
  },
  {
    name: "grey",
    background: "#1f2937",
    card: "#374151",
    text: "#e5e7eb",
    primary: "#f59e0b",
  },
  {
    name: "neon",
    background: "#000000",
    card: "#111111",
    text: "#39ff14",
    primary: "#ff00ff",
  },
];

type ContextType = {
  theme: ThemeType;
  changeTheme: (name: string) => void;
  allThemes: ThemeType[];
  loading: boolean;
};

export const ThemeContext = createContext<ContextType>({
  theme: themes[0],
  changeTheme: () => {},
  allThemes: themes,
  loading: true,
});

export const ThemeProvider = ({ children }: any) => {
  const [theme, setTheme] = useState<ThemeType>(themes[0]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTheme = async () => {
      const saved = await AsyncStorage.getItem("appTheme");
      if (saved) {
        const found = themes.find(t => t.name === saved);
        if (found) setTheme(found);
      }
      setLoading(false);
    };

    loadTheme();
  }, []);

  const changeTheme = async (name: string) => {
    const found = themes.find(t => t.name === name);
    if (found) {
      setTheme(found);
      await AsyncStorage.setItem("appTheme", name);
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, changeTheme, allThemes: themes, loading }}>
      {children}
    </ThemeContext.Provider>
  );
};