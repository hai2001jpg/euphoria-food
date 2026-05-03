require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cron = require("node-cron");
const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json");
const {
  getStoredGoogleLocalRating,
  saveGoogleLocalRating,
  syncGoogleLocalRatingIfNeeded,
} = require("./services/google_rating");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ ok: true, message: "Server is running" });
});

app.get("/api/google-rating", async (req, res) => {
  try {
    const data = await saveGoogleLocalRating();

    return res.json({
      ok: true,
      data,
    });
  } catch (error) {
    const statusCode = error.message.includes("SERP_API_KEY") ? 500 : 502;

    return res.status(statusCode).json({
      ok: false,
      message: error.message,
    });
  }
});

app.get("/api/google-rating/stored", async (req, res) => {
  try {
    const data = await getStoredGoogleLocalRating();

    if (!data) {
      return res.status(404).json({
        ok: false,
        message: "No stored rating was found in Firestore.",
      });
    }

    return res.json({
      ok: true,
      data,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      message: error.message,
    });
  }
});

cron.schedule(
  "0 3 * * *", // start cron job every day at 3 AM
  async () => {
    try {
      const data = await saveGoogleLocalRating();
      console.log(
        `[cron] Google rating synced successfully for ${data.syncDate}.`
      );
    } catch (error) {
      console.error("[cron] Failed to sync Google rating:", error.message);
    }
  },
  {
    timezone: "Europe/Bratislava",
  }
);

syncGoogleLocalRatingIfNeeded()
  .then((data) => {
    console.log(
      `[startup] Google rating is ready for ${data.syncDate}.`
    );
  })
  .catch((error) => {
    console.error("[startup] Failed to prepare Google rating:", error.message);
  });

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
