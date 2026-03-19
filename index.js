import fs from "fs";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

// Read input
async function getInput() {
  const filePath = process.argv[2];

  if (filePath) {
    try {
      return fs.readFileSync(filePath, "utf-8");
    } catch {
      console.error("❌ Error reading file");
      process.exit(1);
    }
  }

  return new Promise((resolve) => {
    let data = "";
    process.stdin.on("data", chunk => data += chunk);
    process.stdin.on("end", () => resolve(data));
  });
}

// Call OpenRouter
async function summarize(text) {
  if (!text || text.trim() === "") {
    console.error("❌ Empty input");
    process.exit(1);
  }

  try {
    console.log("🚀 Calling AI API...");

    
    
    const response = await axios.post(
  "https://openrouter.ai/api/v1/chat/completions",
  {
    model: "openai/gpt-3.5-turbo",
    messages: [
      {
        role: "system",
        content: `Return ONLY JSON:
{
  "summary": "one sentence",
  "key_points": ["point1", "point2", "point3"],
  "sentiment": "positive | neutral | negative"
}`
      },
      {
        role: "user",
        content: text
      }
    ]
  },
  {
    headers: {
      "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "http://localhost",
      "X-Title": "AI Summary Tool"
    }
  }
);

    console.log("✅ API responded");

    const raw = response.data.choices[0].message.content;

    console.log("📥 Raw:", raw);

    const clean = raw.replace(/```json|```/g, "").trim();

    return JSON.parse(clean);

  } catch (err) {
    console.error("❌ API Error:", err.response?.data || err.message);
    process.exit(1);
  }
}

// Print output
function printOutput(data) {
  console.log("\n📌 Summary:");
  console.log(data.summary);

  console.log("\n🔑 Key Points:");
  data.key_points.forEach((p, i) => {
    console.log(`${i + 1}. ${p}`);
  });

  console.log("\n😊 Sentiment:");
  console.log(data.sentiment.toUpperCase());
}

// Run
(async () => {
  console.log("🟢 Program started");

  const input = await getInput();
  console.log("📄 Input received");

  const result = await summarize(input);
  printOutput(result);
})();