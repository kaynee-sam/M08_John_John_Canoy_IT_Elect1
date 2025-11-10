import React, { useEffect, useState } from "react";
import {
  View,
  FlatList,
  TextInput,
  TouchableOpacity,
  Text,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import ChatBubble from "./ChatBubble";
import db from "./database/dbSetup";

export default function ChatScreen({ route }) {
  const { user, chatPartner } = route.params;
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [searchText, setSearchText] = useState("");

  const aiReplies = [
    "That’s refreshing! 🌿",
    "Tell me more about that 🍃",
    "I love the calm vibe 🌱",
    "That sounds natural 🌼",
    "You’re blooming with ideas 🌸",
    "Wow, that’s green and good 🌳",
    "That’s peaceful like a forest 🌲",
    "Beautiful thought 🌾",
    "Oki 😌",
  ];

  const getAIResponse = () =>
    aiReplies[Math.floor(Math.random() * aiReplies.length)];

  const loadMessages = async () => {
    const result = await db.getAllAsync(
      `SELECT * FROM messages 
       WHERE (sender = ? AND receiver = ?) OR (sender = ? AND receiver = ?)
       ORDER BY id DESC`,
      [user.email, chatPartner.email, chatPartner.email, user.email]
    );
    setMessages(result);
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMsg = {
      sender: user.email,
      receiver: chatPartner.email,
      text: input,
    };

    await db.runAsync(
      "INSERT INTO messages (sender, receiver, text) VALUES (?, ?, ?)",
      [newMsg.sender, newMsg.receiver, newMsg.text]
    );

    setMessages((prev) => [{ ...newMsg, id: Date.now() }, ...prev]);
    setInput("");

    setTimeout(async () => {
      const botReply = {
        sender: chatPartner.email,
        receiver: user.email,
        text: getAIResponse(),
      };

      await db.runAsync(
        "INSERT INTO messages (sender, receiver, text) VALUES (?, ?, ?)",
        [botReply.sender, botReply.receiver, botReply.text]
      );

      setMessages((prev) => [{ ...botReply, id: Date.now() }, ...prev]);
    }, 1000);
  };

  // 🌿 Filter messages by search
  const filteredMessages = messages.filter((msg) =>
    msg.text.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <LinearGradient colors={["#e8f5e9", "#a5d6a7", "#81c784"]} style={{ flex: 1 }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={80}
      >
        {/* 🌿 Header showing logged-in user */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>🌱 Collab Chat</Text>
          <Text style={styles.userIndicator}>Logged in as: {user.name}</Text>
        </View>

        {/* 🔍 Search bar */}
        <View style={styles.searchContainer}>
          <TextInput
            value={searchText}
            onChangeText={setSearchText}
            placeholder="Search messages..."
            placeholderTextColor="#558b2f"
            style={styles.searchInput}
          />
        </View>

        {/* 💬 Messages List */}
        <FlatList
          data={filteredMessages}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <ChatBubble
              text={item.text}
              isMe={item.sender === user.email}
              avatar={
                item.sender === user.email
                  ? require("./assets/receiver.jpg")
                  : require("./assets/george.jpeg")
              }
            />
          )}
          inverted
          contentContainerStyle={{ padding: 10 }}
        />

        {/* 📝 Message Input */}
        <View style={styles.inputContainer}>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Type a message..."
            placeholderTextColor="#558b2f"
            style={styles.textInput}
          />
          <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
            <Text style={styles.sendText}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 40,
    paddingBottom: 10,
    backgroundColor: "rgba(255,255,255,0.8)",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#c8e6c9",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2e7d32",
  },
  userIndicator: {
    fontSize: 14,
    color: "#388e3c",
    marginTop: 4,
  },
  searchContainer: {
    padding: 10,
    backgroundColor: "rgba(255,255,255,0.8)",
  },
  searchInput: {
    backgroundColor: "#f1f8e9",
    borderColor: "#81c784",
    borderWidth: 1,
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 8,
    color: "#2e7d32",
  },
  inputContainer: {
    flexDirection: "row",
    padding: 10,
    borderTopWidth: 1,
    borderColor: "#c8e6c9",
    backgroundColor: "rgba(255,255,255,0.9)",
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#81c784",
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 8,
    color: "#2e7d32",
    backgroundColor: "#f1f8e9",
  },
  sendButton: {
    marginLeft: 10,
    backgroundColor: "#66bb6a",
    paddingHorizontal: 20,
    borderRadius: 25,
    justifyContent: "center",
    shadowColor: "#388e3c",
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 3,
  },
  sendText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
