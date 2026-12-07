
const express = require("express");

const app = express();
app.use(express.json());

const donations = [];

app.get("/", (req, res) => {
  res.send("Saweria Roblox Backend Online");
});

app.get("/health", (req, res) => {
  res.json({ status: "online" });
});

app.post("/webhook/saweria", (req, res) => {
  const data = req.body;

  if (!data || !data.id || !data.amount_raw) {
    return res.status(400).json({ error: "Invalid donation data" });
  }

  donations.push({
    id: String(data.id),
    name: data.donator_name || "Anonymous",
    amount: Number(data.amount_raw),
    message: data.message || "",
    time: Date.now()
  });

  console.log("Donation received:", data.id);
  res.json({ status: "received" });
});

app.get("/roblox/donations", (req, res) => {
  const key = process.env.ROBLOX_API_KEY;

  if (!key || req.headers.authorization !== `Bearer ${key}`) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  res.json({ donations: donations.splice(0) });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("Server running on port " + PORT);
});
