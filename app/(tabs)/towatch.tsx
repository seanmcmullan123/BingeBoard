// import { useRouter } from "expo-router";
// import React, { useCallback, useState } from "react";
// import {
//   View,
//   Text,
//   FlatList,
//   Image,
//   TouchableOpacity,
//   StyleSheet,
//   SafeAreaView,
//   Modal,
//   TextInput,
//   Pressable,
//   Alert,
// } from "react-native";
// import { useFocusEffect } from "expo-router";
// import { getMovies, addOrUpdateMovie, removeMovie } from "../../storage/movies";

// export default function ToWatch() {
//   const router = useRouter();
//   const [items, setItems] = useState<any[]>([]);
//   const [filter, setFilter] = useState<"all" | "movie" | "tv">("all");

//   const [rateModalVisible, setRateModalVisible] = useState(false);
//   const [selected, setSelected] = useState<any>(null);
//   const [ratingText, setRatingText] = useState("");

//   const load = async () => {
//     const all = await getMovies();
//     const toWatch = all.filter((x: any) => x.status === "to_watch");
//     setItems(toWatch);
//   };

//   useFocusEffect(
//     useCallback(() => {
//       load();
//     }, [])
//   );

//   const openRate = (item: any) => {
//     setSelected(item);
//     setRatingText("");
//     setRateModalVisible(true);
//   };

//   const saveRating = async () => {
//     const rating = parseInt(ratingText, 10);

//     if (isNaN(rating) || rating < 1 || rating > 10) {
//       Alert.alert("Rating must be 1–10");
//       return;
//     }

//     const updated = {
//       ...selected,
//       status: "watched",
//       rating,
//     };

//     await addOrUpdateMovie(updated);
//     setRateModalVisible(false);
//     setSelected(null);
//     await load();
//     Alert.alert("Moved ✅", "Moved to Watched");
//   };

//   const onRemove = async (id: number, mediaType: string) => {
//     await removeMovie(id, mediaType);
//     await load();
//   };

//   const filteredItems =
//     filter === "all" ? items : items.filter((x) => x.media_type === filter);

//   const totalMovies = items.filter((x) => x.media_type === "movie").length;
//   const totalTV = items.filter((x) => x.media_type === "tv").length;

//   const renderItem = ({ item }: any) => {
//     return (
//       <View style={styles.card}>
//         {item.poster ? (
//           <Image source={{ uri: item.poster }} style={styles.poster} />
//         ) : (
//           <View style={[styles.poster, styles.noPoster]}>
//             <Text style={{ color: "#bbb" }}>No Poster</Text>
//           </View>
//         )}

//         <Text style={styles.title}>{item.title}</Text>
//         <Text style={styles.type}>
//           {item.media_type === "tv" ? "TV" : "Movie"}
//         </Text>

//         <View style={styles.row}>
//           <TouchableOpacity
//             style={[styles.btn, styles.rateBtn]}
//             onPress={() => openRate(item)}
//           >
//             <Text style={styles.btnText}>⭐ Rate</Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             style={[styles.btn, styles.removeBtn]}
//             onPress={() => onRemove(item.id, item.media_type)}
//           >
//             <Text style={styles.btnText}>🗑 Remove</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     );
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <Text style={styles.header}>🎬 To Watch</Text>

//       <View style={styles.homeButtonContainer}>
//         <TouchableOpacity
//           style={styles.homeButton}
//           onPress={() => router.push("/")}
//         >
//           <Text style={styles.homeButtonText}>🏠 Back to Home</Text>
//         </TouchableOpacity>

//         <View style={styles.statsRow}>
//           <Text style={styles.statsText}>🎬 Movies: {totalMovies}</Text>
//           <Text style={styles.statsText}>📺 TV Shows: {totalTV}</Text>
//         </View>
//       </View>

//       <View style={styles.filterRow}>
//         <TouchableOpacity
//           style={[styles.filterBtn, filter === "all" && styles.filterBtnActive]}
//           onPress={() => setFilter("all")}
//         >
//           <Text
//             style={[
//               styles.filterText,
//               filter === "all" && styles.filterTextActive,
//             ]}
//           >
//             All
//           </Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={[
//             styles.filterBtn,
//             filter === "movie" && styles.filterBtnActive,
//           ]}
//           onPress={() => setFilter("movie")}
//         >
//           <Text
//             style={[
//               styles.filterText,
//               filter === "movie" && styles.filterTextActive,
//             ]}
//           >
//             🎬 Movies
//           </Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={[styles.filterBtn, filter === "tv" && styles.filterBtnActive]}
//           onPress={() => setFilter("tv")}
//         >
//           <Text
//             style={[
//               styles.filterText,
//               filter === "tv" && styles.filterTextActive,
//             ]}
//           >
//             📺 TV
//           </Text>
//         </TouchableOpacity>
//       </View>

//       {filteredItems.length === 0 ? (
//         <Text style={styles.empty}>
//           Nothing in this filter yet. Add from Home search.
//         </Text>
//       ) : (
//         <FlatList
//           data={filteredItems}
//           keyExtractor={(item) => `${item.media_type}-${item.id}`}
//           renderItem={renderItem}
//           numColumns={2}
//           contentContainerStyle={{ paddingBottom: 30 }}
//         />
//       )}

//       <Modal
//         transparent
//         animationType="fade"
//         visible={rateModalVisible}
//         onRequestClose={() => setRateModalVisible(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalCard}>
//             <Text style={styles.modalTitle}>Rate (1–10)</Text>
//             <Text style={styles.modalSubtitle}>{selected?.title || ""}</Text>

//             <TextInput
//               value={ratingText}
//               onChangeText={setRatingText}
//               placeholder="e.g. 8"
//               placeholderTextColor="#888"
//               keyboardType="numeric"
//               style={styles.modalInput}
//               maxLength={2}
//             />

//             <View style={styles.modalRow}>
//               <Pressable
//                 style={[styles.modalBtn, styles.modalCancel]}
//                 onPress={() => setRateModalVisible(false)}
//               >
//                 <Text style={styles.modalBtnText}>Cancel</Text>
//               </Pressable>

//               <Pressable
//                 style={[styles.modalBtn, styles.modalSave]}
//                 onPress={saveRating}
//               >
//                 <Text style={styles.modalBtnText}>Save</Text>
//               </Pressable>
//             </View>
//           </View>
//         </View>
//       </Modal>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#121212", paddingHorizontal: 12 },
//   header: { fontSize: 26, fontWeight: "bold", color: "white", marginVertical: 15 },

//   homeButtonContainer: { alignItems: "center", marginBottom: 15 },

//   homeButton: {
//     backgroundColor: "#E50914",
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     borderRadius: 12,
//   },

//   statsContainer: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     backgroundColor: "#1E1E1E",
//     padding: 10,
//     borderRadius: 10,
//     marginBottom: 12,
//     borderWidth: 1,
//     borderColor: "#333",
//   },

//   statsRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     width: "57%",
//     marginTop: 3,
//     marginBottom: 4,
//     paddingHorizontal: 10,
//   },

//   statsText: {
//     color: "white",
//     fontWeight: "bold",
//     fontSize: 14,
//   },

//   homeButtonText: { color: "white", fontWeight: "bold", fontSize: 14 },

//   filterRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginBottom: 12,
//   },

//   filterBtn: {
//     flex: 1,
//     marginHorizontal: 4,
//     paddingVertical: 10,
//     borderRadius: 12,
//     backgroundColor: "#1E1E1E",
//     borderWidth: 1,
//     borderColor: "#333",
//     alignItems: "center",
//   },

//   filterBtnActive: {
//     backgroundColor: "#E50914",
//     borderColor: "#E50914",
//   },

//   filterText: {
//     color: "#bbb",
//     fontWeight: "bold",
//     fontSize: 13,
//   },

//   filterTextActive: { color: "white" },

//   empty: { color: "#bbb", marginTop: 10 },

//   card: { flex: 1, margin: 8, alignItems: "center" },

//   poster: { width: 150, height: 220, borderRadius: 12 },

//   noPoster: {
//     backgroundColor: "#1E1E1E",
//     alignItems: "center",
//     justifyContent: "center",
//   },

//   title: {
//     color: "white",
//     marginTop: 6,
//     textAlign: "center",
//     fontSize: 14,
//     minHeight: 36,
//   },

//   type: { color: "#aaa", marginTop: 2, fontSize: 12 },

//   row: { flexDirection: "row", gap: 8, marginTop: 8 },

//   btn: { paddingVertical: 7, paddingHorizontal: 10, borderRadius: 10 },

//   rateBtn: { backgroundColor: "#E50914" },

//   removeBtn: { backgroundColor: "#333" },

//   btnText: { color: "white", fontWeight: "bold", fontSize: 12 },

//   modalOverlay: {
//     flex: 1,
//     backgroundColor: "rgba(0,0,0,0.6)",
//     justifyContent: "center",
//     alignItems: "center",
//     padding: 20,
//   },

//   modalCard: {
//     width: "100%",
//     maxWidth: 420,
//     backgroundColor: "#1E1E1E",
//     borderRadius: 14,
//     padding: 16,
//     borderWidth: 1,
//     borderColor: "#333",
//   },

//   modalTitle: { color: "white", fontSize: 18, fontWeight: "bold", marginBottom: 6 },

//   modalSubtitle: { color: "#bbb", marginBottom: 12 },

//   modalInput: {
//     backgroundColor: "#121212",
//     borderRadius: 10,
//     padding: 12,
//     color: "white",
//     borderWidth: 1,
//     borderColor: "#333",
//     marginBottom: 12,
//   },

//   modalRow: { flexDirection: "row", justifyContent: "flex-end", gap: 10 },

//   modalBtn: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 10 },

//   modalCancel: { backgroundColor: "#333" },

//   modalSave: { backgroundColor: "#007AFF" },

//   modalBtnText: { color: "white", fontWeight: "bold" },
// });
















import { useRouter, useFocusEffect } from "expo-router";
import React, { useCallback, useMemo, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Modal,
  TextInput,
  Pressable,
  Alert,
  useWindowDimensions,
} from "react-native";
import { getMovies, addOrUpdateMovie, removeMovie } from "../../storage/movies";

export default function ToWatch() {
  const router = useRouter();
  const { width } = useWindowDimensions();

  const [items, setItems] = useState<any[]>([]);
  const [filter, setFilter] = useState<"all" | "movie" | "tv">("all");

  const [rateModalVisible, setRateModalVisible] = useState(false);
  const [selected, setSelected] = useState<any>(null);
  const [ratingText, setRatingText] = useState("");

  const columns = useMemo(() => {
    if (width >= 1700) return 6;
    if (width >= 1350) return 5;
    if (width >= 1000) return 4;
    if (width >= 700) return 3;
    return 2;
  }, [width]);

  const cardWidth = useMemo(() => {
    const horizontalPadding = 24;
    const gapTotal = (columns - 1) * 16;
    const available = width - horizontalPadding - gapTotal;
    return Math.max(110, Math.floor(available / columns));
  }, [width, columns]);

  const load = async () => {
    const all = await getMovies();
    const toWatch = all.filter((x: any) => x.status === "to_watch");
    setItems(toWatch);
  };

  useFocusEffect(
    useCallback(() => {
      load();
    }, [])
  );

  const openRate = (item: any) => {
    setSelected(item);
    setRatingText("");
    setRateModalVisible(true);
  };

  const saveRating = async () => {
    const rating = parseInt(ratingText, 10);

    if (isNaN(rating) || rating < 1 || rating > 10) {
      Alert.alert("Rating must be 1–10");
      return;
    }

    const updated = {
      ...selected,
      status: "watched",
      rating,
    };

    await addOrUpdateMovie(updated);
    setRateModalVisible(false);
    setSelected(null);
    await load();
    Alert.alert("Moved ✅", "Moved to Watched");
  };

  const onRemove = async (id: number, mediaType: string) => {
    await removeMovie(id, mediaType);
    await load();
  };

  const filteredItems =
    filter === "all" ? items : items.filter((x) => x.media_type === filter);

  const totalMovies = items.filter((x) => x.media_type === "movie").length;
  const totalTV = items.filter((x) => x.media_type === "tv").length;

  const renderItem = ({ item }: any) => {
    return (
      <View style={[styles.card, { width: cardWidth }]}>
        {item.poster ? (
          <Image source={{ uri: item.poster }} style={styles.poster} />
        ) : (
          <View style={[styles.poster, styles.noPoster]}>
            <Text style={{ color: "#bbb" }}>No Poster</Text>
          </View>
        )}

        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>

        <Text style={styles.type}>
          {item.media_type === "tv" ? "TV" : "Movie"}
        </Text>

        <View style={styles.row}>
          <TouchableOpacity
            style={[styles.btn, styles.rateBtn]}
            onPress={() => openRate(item)}
          >
            <Text style={styles.btnText}>⭐ Rate</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, styles.removeBtn]}
            onPress={() => onRemove(item.id, item.media_type)}
          >
            <Text style={styles.btnText}>🗑 Remove</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>🎬 To Watch</Text>

      <View style={styles.topActions}>
        <TouchableOpacity
          style={styles.homeButton}
          onPress={() => router.push("/")}
        >
          <Text style={styles.homeButtonText}>🏠 Back to Home</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.statsRow}>
        <Text style={styles.statsText}>🎬 Movies: {totalMovies}</Text>
        <Text style={styles.statsText}>📺 TV Shows: {totalTV}</Text>
      </View>

      <View style={styles.filterRow}>
        <TouchableOpacity
          style={[styles.filterBtn, filter === "all" && styles.filterBtnActive]}
          onPress={() => setFilter("all")}
        >
          <Text
            style={[
              styles.filterText,
              filter === "all" && styles.filterTextActive,
            ]}
          >
            All
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterBtn,
            filter === "movie" && styles.filterBtnActive,
          ]}
          onPress={() => setFilter("movie")}
        >
          <Text
            style={[
              styles.filterText,
              filter === "movie" && styles.filterTextActive,
            ]}
          >
            🎬 Movies
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterBtn, filter === "tv" && styles.filterBtnActive]}
          onPress={() => setFilter("tv")}
        >
          <Text
            style={[
              styles.filterText,
              filter === "tv" && styles.filterTextActive,
            ]}
          >
            📺 TV
          </Text>
        </TouchableOpacity>
      </View>

      {filteredItems.length === 0 ? (
        <Text style={styles.empty}>
          Nothing in this filter yet. Add from Home search.
        </Text>
      ) : (
        <FlatList
          key={columns}
          data={filteredItems}
          keyExtractor={(item) => `${item.media_type}-${item.id}`}
          renderItem={renderItem}
          numColumns={columns}
          columnWrapperStyle={columns > 1 ? styles.gridRow : undefined}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      <Modal
        transparent
        animationType="fade"
        visible={rateModalVisible}
        onRequestClose={() => setRateModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Rate (1–10)</Text>
            <Text style={styles.modalSubtitle}>{selected?.title || ""}</Text>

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
    </SafeAreaView>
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
    marginTop: 12,
    marginBottom: 14,
  },

  topActions: {
    alignItems: "center",
    marginBottom: 12,
  },

  homeButton: {
    backgroundColor: "#E50914",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
  },

  homeButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 12,
    flexWrap: "wrap",
    gap: 8,
  },

  statsText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
  },

  filterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  filterBtn: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: "#1E1E1E",
    borderWidth: 1,
    borderColor: "#333",
    alignItems: "center",
  },

  filterBtnActive: {
    backgroundColor: "#E50914",
    borderColor: "#E50914",
  },

  filterText: {
    color: "#bbb",
    fontWeight: "bold",
    fontSize: 13,
  },

  filterTextActive: {
    color: "white",
  },

  empty: {
    color: "#bbb",
    marginTop: 10,
  },

  listContent: {
    paddingBottom: 30,
  },

  gridRow: {
    justifyContent: "space-between",
    marginBottom: 18,
  },

  card: {
    alignItems: "center",
    marginBottom: 6,
  },

  poster: {
    width: "100%",
    aspectRatio: 2 / 3,
    borderRadius: 12,
    backgroundColor: "#1E1E1E",
  },

  noPoster: {
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    color: "white",
    marginTop: 8,
    textAlign: "center",
    fontSize: 13,
    minHeight: 36,
    width: "100%",
  },

  type: {
    color: "#aaa",
    marginTop: 4,
    fontSize: 11,
    textAlign: "center",
  },

  row: {
    flexDirection: "row",
    gap: 8,
    marginTop: 8,
    flexWrap: "wrap",
    justifyContent: "center",
  },

  btn: {
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 10,
    minWidth: 88,
    alignItems: "center",
  },

  rateBtn: {
    backgroundColor: "#E50914",
  },

  removeBtn: {
    backgroundColor: "#333",
  },

  btnText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 11,
  },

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
});