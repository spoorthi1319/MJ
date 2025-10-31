import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { analyzeMood } from "../../utils/aiService";

export default function MoodJournal() {
  const [userInput, setUserInput] = useState(""); // stores what user types
  const [botResponse, setBotResponse] = useState(""); // stores AI reply

  // function to analyze mood using AI
  const handleAnalyze = async () => {
    if (!userInput.trim()) {
      setBotResponse("Please tell me how you're feeling 🫶");
      return;
    }
    const response = await analyzeMood(userInput);
    setBotResponse(response);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌙 My AI Mood Journal</Text>
      <Text style={styles.subtitle}>How are you feeling today?</Text>

      <TextInput
        style={styles.input}
        placeholder="Type your mood..."
        value={userInput}
        onChangeText={setUserInput}
      />

      <Button title="Analyze Mood 💬" onPress={handleAnalyze} />

      <Text style={styles.response}>
        {botResponse ? `🤖 ${botResponse}` : ""}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#101820FF",
  },
  title: {
    fontSize: 28,
    color: "#FEE715FF",
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: "#fff",
    marginBottom: 20,
  },
  input: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    fontSize: 16,
    marginBottom: 20,
  },
  response: {
    marginTop: 20,
    fontSize: 18,
    color: "#FEE715FF",
    textAlign: "center",
  },
});
