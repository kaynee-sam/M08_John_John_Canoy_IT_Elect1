import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  FlatList,
  TextInput,
  TouchableOpacity,
  Text,
  KeyboardAvoidingView,
  Platform,
  ImageBackground,
} from "react-native";
import BubbleChat from "./BubbleChat";

export default function DisplayChat() {
  const [messages, setMessages] = useState([
    { id: "1", text: "Hey!", sender: "bot" },
    { id: "2", text: "Hello, it’s been a while.", sender: "me" },
    { id: "3", text: "Can we start over?", sender: "bot" },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (input.trim().length === 0) return;
    const newMessage = {
      id: Date.now().toString(),
      text: input,
      sender: "me",
    };
    setMessages([newMessage, ...messages]);
    setInput("");
  };

  return (
    <ImageBackground
      source={require("./assets/chatbg.png")} // background image
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={80}
        >
          <FlatList
            data={messages}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <BubbleChat text={item.text} isMe={item.sender === "me"} />
            )}
            inverted
            contentContainerStyle={{ padding: 10 }}
          />

          {/* Message Input */}
          <View
            style={{
              flexDirection: "row",
              padding: 10,
              backgroundColor: "rgba(255,255,255,0.85)",
              borderTopWidth: 1,
              borderColor: "#ddd",
            }}
          >
            <TextInput
              value={input}
              onChangeText={setInput}
              placeholder="Type a message..."
              placeholderTextColor="#555"
              style={{
                flex: 1,
                borderWidth: 1,
                borderColor: "#ccc",
                borderRadius: 25,
                paddingHorizontal: 15,
                paddingVertical: 8,
                backgroundColor: "white",
              }}
            />
            <TouchableOpacity
              onPress={sendMessage}
              style={{
                marginLeft: 10,
                backgroundColor: "#0078fe",
                paddingHorizontal: 20,
                borderRadius: 25,
                justifyContent: "center",
              }}
            >
              <Text style={{ color: "white", fontWeight: "600" }}>Send</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ImageBackground>
  );
}