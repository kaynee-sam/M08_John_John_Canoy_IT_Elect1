import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import db from "../database/dbSetup";

export default function Profile({ navigation, route }) {
  const { user } = route.params;
  const [name, setName] = useState(user.name);
  const [password, setPassword] = useState(user.password);

  const handleUpdate = async () => {
    await db.runAsync("UPDATE users SET name = ?, password = ? WHERE email = ?", [
      name.trim(),
      password.trim(),
      user.email,
    ]);
    Alert.alert("Profile Updated", "Your profile was successfully updated!");
  };

  const handleLogout = () => navigation.replace("Login");

  return (
    <LinearGradient
      colors={["#d7f2ba", "#a8e6a1", "#6ebf6e"]}
      style={{ flex: 1 }}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={80}
      >
        <ScrollView contentContainerStyle={styles.container}>
          <Image
            source={require("../assets/logo1.jpg")}
            style={styles.logoImage}
          />
          <Text style={styles.header}>👤 Your Profile</Text>

          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Full Name"
            placeholderTextColor="#4e704e"
          />

          <TextInput
            style={[styles.input, { backgroundColor: "#f0f0f0cc", color: "#888" }]}
            value={user.email}
            editable={false}
            placeholder="Email"
            placeholderTextColor="#4e704e"
          />

          <TextInput
            style={styles.input}
            value={password}
            secureTextEntry
            onChangeText={setPassword}
            placeholder="Password"
            placeholderTextColor="#4e704e"
          />

          <TouchableOpacity style={styles.button} onPress={handleUpdate}>
            <LinearGradient
              colors={["#4CAF50", "#2E7D32"]}
              style={styles.buttonGradient}
            >
              <Text style={styles.buttonText}>Save Changes</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
    paddingVertical: 60,
  },
  logoImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1B5E20",
    marginBottom: 25,
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#A5D6A7",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 15,
    backgroundColor: "#ffffffcc",
    color: "#2E7D32",
  },
  button: {
    width: "100%",
    borderRadius: 10,
    overflow: "hidden",
    marginTop: 10,
  },
  buttonGradient: {
    paddingVertical: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  logoutButton: {
    marginTop: 30,
    width: "100%",
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 10,
    backgroundColor: "rgba(255, 255, 255, 0.6)",
  },
  logoutText: {
    color: "#C62828",
    fontWeight: "bold",
    fontSize: 16,
  },
});
