import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Modal,
  Pressable,
} from "react-native";
import { router } from "expo-router";
import { createUserWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "../firebase";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const [popupVisible, setPopupVisible] = useState(false);
  const [popupTitle, setPopupTitle] = useState("");
  const [popupMessage, setPopupMessage] = useState("");
  const [popupAction, setPopupAction] = useState<null | (() => void)>(null);

  const isValidEmail = (value: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  };

  const showPopup = (
    title: string,
    message: string,
    action?: () => void
  ) => {
    setPopupTitle(title);
    setPopupMessage(message);
    setPopupAction(() => action || null);
    setPopupVisible(true);
  };

  const closePopup = () => {
    setPopupVisible(false);

    if (popupAction) {
      const action = popupAction;
      setPopupAction(null);
      action();
    }
  };

  const handleRegister = async () => {
    const cleanEmail = email.trim();
    const cleanPassword = password.trim();

    if (!cleanEmail || !cleanPassword) {
      showPopup("Missing Details", "Please enter both email and password.");
      return;
    }

    if (!isValidEmail(cleanEmail)) {
      showPopup("Invalid Email", "Please enter a valid email address.");
      return;
    }

    if (cleanPassword.length < 6) {
      showPopup(
        "Password Too Short",
        "Password must be at least 6 characters long."
      );
      return;
    }

    try {
      setLoading(true);

      await createUserWithEmailAndPassword(auth, cleanEmail, cleanPassword);
      await signOut(auth);

      showPopup("Success", "Created account successfully.", () => {
        router.replace("/login");
      });
    } catch (error: any) {
      const code = error?.code || "";

      if (code === "auth/email-already-in-use") {
        showPopup("Email In Use", "That email is already registered.");
      } else if (code === "auth/invalid-email") {
        showPopup("Invalid Email", "Please enter a valid email address.");
      } else if (code === "auth/weak-password") {
        showPopup(
          "Weak Password",
          "Password must be at least 6 characters long."
        );
      } else if (code === "auth/network-request-failed") {
        showPopup(
          "Connection Error",
          "Please check your internet connection and try again."
        );
      } else {
        showPopup(
          "Register Failed",
          error?.message || "Something went wrong."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.card}>
            <Text style={styles.logo}>🎬</Text>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>
              Make your BingeBoard account to save your watchlist, ratings, and
              TV shows.
            </Text>

            <Text style={styles.label}>Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              placeholderTextColor="#888"
              autoCapitalize="none"
              keyboardType="email-address"
              style={styles.input}
            />

            <Text style={styles.label}>Password</Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Minimum 6 characters"
              placeholderTextColor="#888"
              secureTextEntry
              style={styles.input}
            />

            <Text style={styles.helpText}>
              Use a valid email and a password with at least 6 characters.
            </Text>

            <TouchableOpacity
              style={[styles.primaryButton, loading && styles.disabledButton]}
              onPress={handleRegister}
              disabled={loading}
            >
              <Text style={styles.primaryButtonText}>
                {loading ? "Creating Account..." : "Register"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => router.push("/login")}
            >
              <Text style={styles.secondaryButtonText}>
                Already have an account? Login
              </Text>
            </TouchableOpacity>


            <TouchableOpacity
              style={styles.homeButton}
              onPress={() => router.push("/")}
            >
              <Text style={styles.homeButtonText}>← Back to Home</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <Modal
        transparent
        animationType="fade"
        visible={popupVisible}
        onRequestClose={closePopup}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{popupTitle}</Text>
            <Text style={styles.modalMessage}>{popupMessage}</Text>

            <Pressable style={styles.modalButton} onPress={closePopup}>
              <Text style={styles.modalButtonText}>OK</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: "#121212",
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  card: {
    backgroundColor: "#1E1E1E",
    borderRadius: 18,
    padding: 24,
    borderWidth: 1,
    borderColor: "#333",
  },
  logo: {
    fontSize: 42,
    textAlign: "center",
    marginBottom: 8,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    color: "#aaa",
    textAlign: "center",
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 24,
  },
  label: {
    color: "white",
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 8,
    marginTop: 4,
  },
  input: {
    backgroundColor: "#121212",
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 14,
    color: "white",
    fontSize: 15,
    marginBottom: 14,
  },
  helpText: {
    color: "#888",
    fontSize: 12,
    marginBottom: 18,
    lineHeight: 18,
  },
  primaryButton: {
    backgroundColor: "#E50914",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
  },
  disabledButton: {
    opacity: 0.7,
  },
  primaryButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  secondaryButton: {
    backgroundColor: "#2A2A2A",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#444",
  },
  secondaryButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 15,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.65)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalCard: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: "#1E1E1E",
    borderRadius: 18,
    padding: 22,
    borderWidth: 1,
    borderColor: "#333",
  },
  homeButton: {
  marginTop: 10,
  backgroundColor: "#121212",
  paddingVertical: 14,
  borderRadius: 12,
  alignItems: "center",
  borderWidth: 1,
  borderColor: "#333",
},

homeButtonText: {
  color: "#bbb",
  fontWeight: "bold",
  fontSize: 15,
},
  modalTitle: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  modalMessage: {
    color: "#ccc",
    fontSize: 15,
    lineHeight: 22,
    textAlign: "center",
    marginBottom: 20,
  },
  modalButton: {
    backgroundColor: "#E50914",
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: "center",
  },
  modalButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});


