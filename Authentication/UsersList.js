import React, { useEffect, useState, useLayoutEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import db from "../database/dbSetup";

export default function UsersList({ navigation, route }) {
  const { user } = route.params;
  const [users, setUsers] = useState([]);

  // Ensure default user exists
  const ensureDefaultUser = async () => {
    const existing = await db.getAllAsync(
      "SELECT * FROM users WHERE email = ?",
      ["samyang@gmail.com"]
    );
    if (existing.length === 0) {
      await db.runAsync(
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
        ["Sammie Canoy", "samyang@gmail.com", "sam1234"]
      );
    }
  };

  // Load users excluding logged-in user
  const loadUsers = async () => {
    try {
      await ensureDefaultUser();

      const result = await db.getAllAsync(
        "SELECT * FROM users WHERE email != ?",
        [user.email]
      );

      const withLastMessage = await Promise.all(
        result.map(async (u) => {
          try {
            const lastMsg = await db.getAllAsync(
              "SELECT text FROM messages WHERE (sender = ? AND receiver = ?) OR (sender = ? AND receiver = ?) ORDER BY id DESC LIMIT 1",
              [user.email, u.email, u.email, user.email]
            );
            return { ...u, lastMessage: lastMsg[0]?.text || "No messages yet 🌿" };
          } catch (e) {
            console.error("Error loading last message for user", u.email, e);
            return { ...u, lastMessage: "No messages yet 🌿" };
          }
        })
      );

      setUsers(withLastMessage);
    } catch (e) {
      console.error("Error loading users:", e);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", loadUsers);
    return unsubscribe;
  }, [navigation]);

  // Header with options
  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: "🌿 Collab Network",
      headerStyle: { backgroundColor: "#4CAF50" },
      headerTintColor: "#fff",
      headerRight: () => (
        <TouchableOpacity
          onPress={() =>
            Alert.alert("Menu", "Choose an option", [
              {
                text: "Edit Profile",
                onPress: () => navigation.navigate("Profile", { user }),
              },
              {
                text: "Logout",
                style: "destructive",
                onPress: () => navigation.replace("Login"),
              },
              { text: "Cancel", style: "cancel" },
            ])
          }
        >
          <Text style={{ fontSize: 24, color: "#fff", marginRight: 10 }}>☰</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  return (
    <LinearGradient
      colors={["#d7f2ba", "#a8e6a1", "#6ebf6e"]}
      style={styles.container}
    >
      <Text style={styles.header}>🌱 Connected Users</Text>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.userRow}
            onPress={() => navigation.navigate("Chat", { user, chatPartner: item })}
          >
            <Image
              source={require("../assets/receiver.jpg")}
              style={styles.avatar}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.lastMsg} numberOfLines={1}>
                {item.lastMessage}
              </Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No other users yet 🌿</Text>
        }
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1B5E20",
    textAlign: "center",
    marginVertical: 10,
    textShadowColor: "#a8e6a1",
    textShadowRadius: 6,
  },
  userRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    marginVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 12,
    borderColor: "#c8e6c9",
    borderWidth: 1,
    shadowColor: "#2E7D32",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 27,
    marginRight: 12,
    borderWidth: 2,
    borderColor: "#81C784",
  },
  name: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#1B5E20",
  },
  lastMsg: {
    color: "#388E3C",
    fontSize: 14,
    marginTop: 3,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 40,
    color: "#2E7D32",
    fontSize: 16,
  },
});
