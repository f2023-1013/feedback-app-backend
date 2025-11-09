const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const FILE_PATH = "./feedback.json";

// Load existing feedbacks from file (if file exists)
let feedbacks = [];
if (fs.existsSync(FILE_PATH)) {
  try {
    const data = fs.readFileSync(FILE_PATH, "utf-8");
    feedbacks = JSON.parse(data);
    console.log(`📂 Loaded ${feedbacks.length} feedback(s) from file.`);
  } catch (err) {
    console.error("❌ Error reading feedback.json:", err);
  }
}

// Default route
app.get("/", (req, res) => {
  res.send("🚀 Feedback API with File Storage is running!");
});

// Get all feedbacks
app.get("/feedback", (req, res) => {
  res.json(feedbacks);
});

// Add new feedback
app.post("/feedback", (req, res) => {
  const { name, message } = req.body;
  if (!name || !message) {
    return res.status(400).json({ error: "Name and message are required." });
  }

  const newFeedback = {
    id: feedbacks.length + 1,
    name,
    message,
    date: new Date().toLocaleString(),
  };

  feedbacks.push(newFeedback);

  // Save to file
  try {
    fs.writeFileSync(FILE_PATH, JSON.stringify(feedbacks, null, 2));
    console.log("💾 Feedback saved to file:", newFeedback);
  } catch (err) {
    console.error("❌ Error writing to feedback.json:", err);
  }

  res.status(201).json({ message: "Feedback received!", feedback: newFeedback });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on: http://localhost:${PORT}`);
});
