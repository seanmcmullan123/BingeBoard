import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import SearchScreen from "./screens/SearchScreen";
import ToWatchScreen from "./screens/ToWatchScreen";
import WatchedScreen from "./screens/WatchedScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ title: "Login" }}
        />
        <Stack.Screen
          name="Register"
          component={RegisterScreen}
          options={{ title: "Register" }}
        />
        <Stack.Screen
          name="Search"
          component={SearchScreen}
          options={{ title: "Search" }}
        />
        <Stack.Screen
          name="To Watch"
          component={ToWatchScreen}
          options={{ title: "To Watch" }}
        />
        <Stack.Screen
          name="Watched"
          component={WatchedScreen}
          options={{ title: "Watched" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}