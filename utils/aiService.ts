import Constants from "expo-constants";

const HF_API_KEY = Constants.expoConfig?.extra?.EXPO_PUBLIC_HF_API_KEY;
console.log("🔑 HuggingFace Key:", HF_API_KEY ? "Loaded ✅" : "❌ Missing");

export async function analyzeMood(text: string): Promise<string> {
  try {
    console.log("📩 Sending to HF:", text);

    const response = await fetch(
      "https://api-inference.huggingface.co/models/cardiffnlp/twitter-roberta-base-sentiment",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${HF_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ inputs: text }),
      }
    );

    const data = await response.json();
    console.log("🧠 HF API Response:", data);

    if (Array.isArray(data) && data[0] && data[0][0]) {
      const mood = data[0][0].label.toLowerCase();
      const score = data[0][0].score;

      if (mood === "negative") {
        return `😔 You seem a bit down today (${(score * 100).toFixed(0)}%). Maybe take a short break or do something relaxing.`;
      } else if (mood === "positive") {
        return `😊 You're in a great mood! Keep it up (${(score * 100).toFixed(0)}%) 🌞`;
      } else {
        return `😐 You seem neutral today (${(score * 100).toFixed(0)}%).`;
      }
    } else {
      return "AI couldn't analyze your mood.";
    }
  } catch (err) {
    console.error("❌ HuggingFace Error:", err);
    return "AI couldn't analyze your mood.";
  }
}
