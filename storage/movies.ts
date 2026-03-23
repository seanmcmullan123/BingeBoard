// // import AsyncStorage from "@react-native-async-storage/async-storage";

// // const STORAGE_KEY = "BINGEBOARD_MOVIES";

// // export const getMovies = async () => {
// //   const data = await AsyncStorage.getItem(STORAGE_KEY);
// //   return data ? JSON.parse(data) : [];
// // };

// // export const saveMovies = async (movies: any[]) => {
// //   await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
// // };

// // export const addOrUpdateMovie = async (movie: any) => {
// //   const movies = await getMovies();

// //   const index = movies.findIndex((m: any) => m.id === movie.id);

// //   if (index !== -1) {
// //     movies[index] = movie; // update existing
// //   } else {
// //     movies.push(movie); // add new
// //   }

// //   await saveMovies(movies);
// // };

// // export const removeMovie = async (id: number) => {
// //   const movies = await getMovies();
// //   const updated = movies.filter((m: any) => m.id !== id);
// //   await saveMovies(updated);
// // };







// import {
//   collection,
//   doc,
//   getDocs,
//   setDoc,
//   deleteDoc,
//   writeBatch,
// } from "firebase/firestore";
// import { auth, db } from "../firebase";

// export const getMovies = async () => {
//   const user = auth.currentUser;
//   if (!user) return [];

//   const moviesRef = collection(db, "users", user.uid, "movies");
//   const snapshot = await getDocs(moviesRef);

//   return snapshot.docs.map((docSnap) => docSnap.data());
// };

// export const saveMovies = async (movies: any[]) => {
//   const user = auth.currentUser;
//   if (!user) throw new Error("No logged in user");

//   const batch = writeBatch(db);

//   movies.forEach((movie) => {
//     const docId = `${movie.media_type}-${movie.id}`;
//     const movieRef = doc(db, "users", user.uid, "movies", docId);

//     batch.set(movieRef, movie);
//   });

//   await batch.commit();
// };

// export const addOrUpdateMovie = async (movie: any) => {
//   const user = auth.currentUser;
//   if (!user) throw new Error("No logged in user");

//   const docId = `${movie.media_type}-${movie.id}`;

//   await setDoc(doc(db, "users", user.uid, "movies", docId), movie);
// };

// export const removeMovie = async (id: number, mediaType: string) => {
//   const user = auth.currentUser;
//   if (!user) throw new Error("No logged in user");

//   const docId = `${mediaType}-${id}`;
//   await deleteDoc(doc(db, "users", user.uid, "movies", docId));
// };


import {
  collection,
  doc,
  getDocs,
  setDoc,
  deleteDoc,
  writeBatch,
} from "firebase/firestore";
import { auth, db } from "../firebase";

export const getMovies = async () => {
  const user = auth.currentUser;
  if (!user) return [];

  const moviesRef = collection(db, "users", user.uid, "movies");
  const snapshot = await getDocs(moviesRef);

  return snapshot.docs.map((docSnap) => docSnap.data());
};

export const saveMovies = async (movies: any[]) => {
  const user = auth.currentUser;
  if (!user) throw new Error("No logged in user");

  const batch = writeBatch(db);

  movies.forEach((movie) => {
    const docId = `${movie.media_type}-${movie.id}`;
    const movieRef = doc(db, "users", user.uid, "movies", docId);

    batch.set(movieRef, movie);
  });

  await batch.commit();
};

export const addOrUpdateMovie = async (movie: any) => {
  const user = auth.currentUser;
  if (!user) throw new Error("No logged in user");

  const docId = `${movie.media_type}-${movie.id}`;

  await setDoc(doc(db, "users", user.uid, "movies", docId), movie);
};

export const removeMovie = async (id: number, mediaType: string) => {
  const user = auth.currentUser;
  if (!user) throw new Error("No logged in user");

  const docId = `${mediaType}-${id}`;
  await deleteDoc(doc(db, "users", user.uid, "movies", docId));
};