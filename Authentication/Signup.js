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

export default function Signup({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    try {
      if (!name || !email || !password) {
        Alert.alert("Missing Fields", "Please fill in all fields");
        return;
      }

      await db.runAsync(
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
        [name.trim(), email.trim(), password.trim()]
      );

      Alert.alert("Success", "Account created successfully!");
      navigation.navigate("Login");
    } catch (err) {
      if (err.message.includes("UNIQUE constraint failed")) {
        Alert.alert("Duplicate Email", "This email is already registered");
      } else {
        console.error(err);
        Alert.alert("Error", "Something went wrong while signing up");
      }
    }
  };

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
          <Text style={styles.logo}>Create Account 🌱</Text>
          <Text style={styles.subtitle}>Join the Collab ecosystem</Text>

          <TextInput
            style={styles.input}
            placeholder="Full Name"
            placeholderTextColor="#4e704e"
            value={name}
            onChangeText={setName}
          />

          <TextInput
            style={styles.input}
            placeholder="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#4e704e"
            value={email}
            onChangeText={setEmail}
          />

          <TextInput
            style={styles.input}
            placeholder="Password"
            secureTextEntry
            placeholderTextColor="#4e704e"
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity style={styles.button} onPress={handleSignup}>
            <LinearGradient
              colors={["#4CAF50", "#2E7D32"]}
              style={styles.buttonGradient}
            >
              <Text style={styles.buttonText}>Sign Up</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate("Login")}>
            <Text style={styles.linkText}>Already have an account? Login</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 60,
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
    paddingVertical: 60,
  },
  logoImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },
  logo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#1B5E20",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: "#33691E",
    marginBottom: 30,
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
  linkText: {
    color: "#1B5E20",
    marginTop: 20,
    fontSize: 14,
  },
});
