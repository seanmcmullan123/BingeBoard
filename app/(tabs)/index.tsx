import { KeyboardAvoidingView, Platform } from "react-native";
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Modal,
  Pressable,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { addOrUpdateMovie } from "../../storage/movies";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase";

const API_KEY = "6edf1358bfe4a6d2f35db741ee24c3c1";

export default function HomeScreen() {
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [message, setMessage] = useState("");
  

  // Rating modal state
  const [rateModalVisible, setRateModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [ratingText, setRatingText] = useState("");


  // 🔎 Live Search (Autocomplete)
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (query.length < 2) {
        setResults([]);
        return;
      }

      const fetchMovies = async () => {
        try {
          const url = `https://api.themoviedb.org/3/search/multi?api_key=${API_KEY}&query=${encodeURIComponent(
            query
          )}`;
          const response = await fetch(url);
          const data = await response.json();

          // Only keep movies + tv (exclude people)
          const filtered = (data.results || []).filter(
            (x: any) => x.media_type === "movie" || x.media_type === "tv"
          );

          setResults(filtered);
        } catch (error) {
          console.log("API error:", error);
        }
      };

      fetchMovies();
    }, 400);

    return () => clearTimeout(delayDebounce);
  }, [query]);

  const buildMediaObject = (item: any) => {
    return {
      id: item.id,
      media_type: item.media_type, // "movie" or "tv"
      title: item.title || item.name,
      poster: item.poster_path
        ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
        : null,
    };
  };



    const handleAddToWatch = async (item: any) => {
      console.log("ADD pressed:", item?.id);
  const media = {
    id: item.id,
    media_type: item.media_type,
    title: item.title || item.name,
    poster: item.poster_path
      ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
      : null,
    status: "to_watch",
    rating: null,
  };

  await addOrUpdateMovie(media);

    setMessage(`"${media.title}" added to To Watch 🎬`);

    setTimeout(() => {
      setMessage("");
    }, 2000);
};

  const handleLogout = async () => {
    try {
      await signOut(auth);
      //router.replace("/");
    } catch (error) {
      console.log("Logout error:", error);
    }
  };

  // ⭐ Open Rate modal
  const openRateModal = (item: any) => {
    setSelectedItem(item);
    setRatingText("");
    setRateModalVisible(true);
  };

  // ⭐ Save rating to Watched
  const saveRating = async () => {
    if (!selectedItem) return;

    const rating = parseInt(ratingText, 10);
    if (isNaN(rating) || rating < 1 || rating > 10) {
      Alert.alert("Rating must be 1–10");
      return;
    }

    const media = buildMediaObject(selectedItem);

    const entry = {
      ...media,
      status: "watched",
      rating,
      comment: "",
    };

    await addOrUpdateMovie(entry);
    setRateModalVisible(false);
    setSelectedItem(null);

    // Alert.alert("Saved ⭐", `"${entry.title}" added to Watched with ${rating}/10`);

    setMessage(`"${entry.title}" rated ${rating}/10 ⭐ and added to Watched`);

    setTimeout(() => {
      setMessage("");
    }, 2000);

  };

  const renderItem = ({ item }: any) => {
    if (!item.poster_path) return null;

    const poster = `https://image.tmdb.org/t/p/w500${item.poster_path}`;
    const title = item.title || item.name;

    return (
      <View style={styles.card}>
        <Image source={{ uri: poster }} style={styles.poster} />
        <Text style={styles.title}>{title}</Text>

        {/* Two separate buttons */}
        <View style={styles.buttonRow}>
          {/* <TouchableOpacity
            style={[styles.actionBtn, styles.addBtn]}
            onPress={() => handleAddToWatch(item)}
          >
            <Text style={styles.actionText}>+ Add</Text>
          </TouchableOpacity> */}

            <TouchableOpacity
              style={[styles.actionBtn, styles.addBtn]}
              onPress={() => handleAddToWatch(item)}
            >
              <Text style={styles.actionText}>+ Add</Text>
            </TouchableOpacity>


          <TouchableOpacity
            style={[styles.actionBtn, styles.rateBtn]}
            onPress={() => openRateModal(item)}
          >
            <Text style={styles.actionText}>⭐ Rate</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  return (
  <KeyboardAvoidingView
    style={{ flex: 1 }}
    behavior={Platform.OS === "ios" ? "padding" : undefined}
  >

    
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.header}>🎬 BingeBoard</Text>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {message !== "" && (
        <View style={styles.messageBox}>
          <Text style={styles.messageText}>{message}</Text>
        </View>
      )}

      <TextInput
        placeholder="Search Movies or TV Shows..."
        placeholderTextColor="#888"
        value={query}
        onChangeText={setQuery}
        style={styles.input}
        autoFocus
      />

      <FlatList
        data={results}
        keyExtractor={(item) => `${item.media_type}-${item.id}`}
        renderItem={renderItem}
        numColumns={2}
        contentContainerStyle={{ paddingBottom: 120 }}
      />

      {/* Rating Modal */}
      <Modal
        transparent
        animationType="fade"
        visible={rateModalVisible}
        onRequestClose={() => setRateModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Rate (1–10)</Text>
            <Text style={styles.modalSubtitle}>
              {selectedItem ? selectedItem.title || selectedItem.name : ""}
            </Text>

            <TextInput
              value={ratingText}
              onChangeText={setRatingText}
              placeholder="e.g. 8"
              placeholderTextColor="#888"
              keyboardType="numeric"
              style={styles.modalInput}
              maxLength={2}
            />

            <View style={styles.modalRow}>
              <Pressable
                style={[styles.modalBtn, styles.modalCancel]}
                onPress={() => setRateModalVisible(false)}
              >
                <Text style={styles.modalBtnText}>Cancel</Text>
              </Pressable>

              <Pressable
                style={[styles.modalBtn, styles.modalSave]}
                onPress={saveRating}
              >
                <Text style={styles.modalBtnText}>Save</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      {/* Custom Bottom Navigation */}
      <View style={styles.bottomNav}>
        {/* <TouchableOpacity onPress={() => router.push("/")}>
          <Text style={styles.navText}>🏠 Home</Text>
        </TouchableOpacity> */}

        <TouchableOpacity onPress={() => router.replace("/(tabs)")}>
        <Text style={styles.navText}>🏠 Home</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/towatch")}>
          <Text style={styles.navText}>🎬 To Watch</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/watched")}>
          <Text style={styles.navText}>⭐ Watched</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    paddingHorizontal: 12,
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    color: "white",
    marginVertical: 15,
  },
  input: {
    backgroundColor: "#1E1E1E",
    padding: 12,
    borderRadius: 10,
    color: "white",
    marginBottom: 15,
  },
  card: {
    flex: 1,
    margin: 8,
    alignItems: "center",
  },
  poster: {
    width: 150,
    height: 220,
    borderRadius: 12,
  },
  title: {
    color: "white",
    marginTop: 6,
    textAlign: "center",
    fontSize: 14,
    minHeight: 36,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 8,
  },
  actionBtn: {
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  addBtn: {
    backgroundColor: "#007AFF",
  },
  rateBtn: {
    backgroundColor: "#E50914",
  },
  actionText: {
    color: "white",
    fontWeight: "bold",
  },

  topBar: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  marginVertical: 15,
},

logoutButton: {
  backgroundColor: "#333",
  paddingVertical: 8,
  paddingHorizontal: 14,
  borderRadius: 10,
},

logoutButtonText: {
  color: "white",
  fontWeight: "bold",
  fontSize: 13,
},

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalCard: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#1E1E1E",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "#333",
  },
  modalTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 6,
  },
  modalSubtitle: {
    color: "#bbb",
    marginBottom: 12,
  },
  modalInput: {
    backgroundColor: "#121212",
    borderRadius: 10,
    padding: 12,
    color: "white",
    borderWidth: 1,
    borderColor: "#333",
    marginBottom: 12,
  },
  modalRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
  },
  modalBtn: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  modalCancel: {
    backgroundColor: "#333",
  },
  modalSave: {
    backgroundColor: "#007AFF",
  },
  modalBtnText: {
    color: "white",
    fontWeight: "bold",
  },

  messageBox: {
  backgroundColor: "#1DB954",
  padding: 10,
  borderRadius: 10,
  marginBottom: 10,
  },

  messageText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },



  bottomNav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#1E1E1E",
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: "#333",
  },
  navText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
  },
});



