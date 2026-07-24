import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "FOLLOWED_PARCELS";

export async function saveFollowedParcels(ids: string[]) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch (error) {
    console.error("Erreur lors de la sauvegarde :", error);
  }
}

export async function getFollowedParcels(): Promise<string[]> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);

    if (!data) {
      return [];
    }

    return JSON.parse(data);
  } catch (error) {
    console.error("Erreur lors du chargement :", error);
    return [];
  }
}