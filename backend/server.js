const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.post("/check", async (req, res) => {
  const { email } = req.body;

  try {
    const response = await axios.post(
      "http://127.0.0.1:6000/predict",
      { email },
      { headers: { "Content-Type": "application/json" } }
    );

    res.json({
      fraud: response.data.fraud,
      confidence: response.data.confidence
    });

  } catch (error) {
    console.error("NODE → FLASK ERROR:", error.message);
    res.status(500).json({
      fraud: false,
      confidence: 0,
      error: "ML service not reachable"
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
