
// import { Stack } from "expo-router";

// export default function Layout() {
//   return <Stack screenOptions={{ headerShown: false }} />;
// }



import React, { useEffect, useState } from "react";
import { Tabs, Redirect } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";
import { View, ActivityIndicator } from "react-native";
import { auth } from "../../firebase";

export default function TabsLayout() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#121212" }}>
        <ActivityIndicator size="large" color="#E50914" />
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  // return (
  //   <Tabs screenOptions={{ headerShown: false }}>
  //     <Tabs.Screen name="index" options={{ title: "Home" }} />
  //     <Tabs.Screen name="towatch" options={{ title: "To Watch" }} />
  //     <Tabs.Screen name="watched" options={{ title: "Watched" }} />
  //   </Tabs>
  // );

  return (
  <Tabs
    screenOptions={{
      headerShown: false,
      tabBarStyle: { display: "none" },
    }}
  >
    <Tabs.Screen name="index" options={{ title: "Home" }} />
    <Tabs.Screen name="towatch" options={{ title: "To Watch" }} />
    <Tabs.Screen name="watched" options={{ title: "Watched" }} />
    <Tabs.Screen name="explore" options={{ href: null }} />
  </Tabs>
);
}




