import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAtFSI91YjRcVGai02m_bdgizbOT8BR1Gw",
  authDomain: "bingeboard-daad9.firebaseapp.com",
  projectId: "bingeboard-daad9",
  storageBucket: "bingeboard-daad9.firebasestorage.app",
  messagingSenderId: "1055831049592",
  appId: "1:1055831049592:web:db1c69bfda1c1236d0f48d",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;