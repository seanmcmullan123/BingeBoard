import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "BINGEBOARD_MOVIES";

// Get all saved movies
export const getMovies = async () => {
  const data = await AsyncStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

// Save full movie list
export const saveMovies = async (movies) => {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
};


