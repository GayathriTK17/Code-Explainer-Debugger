require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/analyze", async (req, res) => {
  const { code } = req.body;

  if (!code) {
    return res.status(400).json({ error: "No code provided" });
  }

  try {
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + process.env.GROQ_API_KEY
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "user",
              content: "You are a code analysis expert. Analyze the following code and return a JSON object with exactly these 4 keys:\n1. \"language\": the programming language detected (just the name, e.g. \"Python\")\n2. \"explanation\": a plain English explanation of what the code does (2-4 sentences)\n3. \"bugs\": an array of objects, each with \"issue\" and \"fix\" keys describing bugs found. If no bugs, return empty array.\n4. \"improvements\": an array of strings, each a suggestion to make the code cleaner or better. If none, return empty array.\n\nReturn ONLY the JSON object. No markdown, no backticks, no extra text.\n\nCode to analyze:\n" + code
            }
          ]
        })
      }
    );

    const data = await response.json();
    console.log("Groq raw response:", JSON.stringify(data, null, 2));

    if (!data.choices || !data.choices[0]) {
      console.log("No choices found:", data);
      return res.status(500).json({ error: "Groq returned no response", detail: data });
    }

    const raw = data.choices[0].message.content;
    const cleaned = raw.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleaned);
    res.json(parsed);
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});