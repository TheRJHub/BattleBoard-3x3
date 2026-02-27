import AsyncStorage from "@react-native-async-storage/async-storage";

export const saveName = async (name: string) => {
  await AsyncStorage.setItem("playerName", name);
};

export const getName = async () => {
  return await AsyncStorage.getItem("playerName");
};