import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

const API_KEY = "6edf1358bfe4a6d2f35db741ee24c3c1";

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const searchMovies = async () => {
    if (!query) return;

    const url = `https://api.themoviedb.org/3/search/multi?api_key=${API_KEY}&query=${query}`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      setResults(data.results || []);
    } catch (error) {
      console.log("API error:", error);
    }
  };

  const renderItem = ({ item }) => {
    if (!item.poster_path) return null;

    const poster = `https://image.tmdb.org/t/p/w500${item.poster_path}`;
    const title = item.title || item.name;

    return (
      <View style={styles.card}>
        <Image source={{ uri: poster }} style={styles.poster} />
        <Text style={styles.title}>{title}</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => alert("Add to Watchlist coming next")}
        >
          <Text style={{ color: "#fff" }}>Add</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search Movies or TV Shows..."
        value={query}
        onChangeText={setQuery}
        style={styles.input}
      />

      <TouchableOpacity style={styles.searchBtn} onPress={searchMovies}>
        <Text style={{ color: "#fff" }}>Search</Text>
      </TouchableOpacity>

      <FlatList
        data={results}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  input: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  searchBtn: {
    backgroundColor: "#000",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  card: { marginBottom: 20, alignItems: "center" },
  poster: { width: 120, height: 180, borderRadius: 8 },
  title: { marginTop: 5, fontWeight: "bold", textAlign: "center" },
  button: {
    backgroundColor: "#007AFF",
    padding: 8,
    marginTop: 5,
    borderRadius: 6,
  },
});
