import React from "react";
import { View, Text, Image } from "react-native";

export default function BubbleChat({ text, isMe }) {
  return (
    <View
      style={{
        flexDirection: isMe ? "row-reverse" : "row",
        alignItems: "flex-end",
        marginVertical: 5,
      }}
    >
      {/* Show avatar only for bot */}
      {!isMe && (
        <Image
          source={require("./assets/receiver.jpg")}
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            marginHorizontal: 6,
          }}
        />
      )}

      {/* Chat bubble */}
      <View
        style={{
          alignSelf: isMe ? "flex-end" : "flex-start",
          backgroundColor: isMe ? "#0078fe" : "#e5e5ea",
          padding: 10,
          borderRadius: 15,
          maxWidth: "70%",
          borderTopRightRadius: isMe ? 0 : 15,
          borderTopLeftRadius: isMe ? 15 : 0,
        }}
      >
        <Text style={{ color: isMe ? "white" : "black", fontSize: 16 }}>
          {text}
        </Text>
      </View>
    </View>
  );
}