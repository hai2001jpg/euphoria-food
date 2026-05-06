require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cron = require("node-cron");
const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json");

const firebaseConfig = {
  credential: admin.credential.cert(serviceAccount),
};

if (process.env.FIREBASE_STORAGE_BUCKET) {
  firebaseConfig.storageBucket = process.env.FIREBASE_STORAGE_BUCKET;
}

admin.initializeApp(firebaseConfig);

const googleRatingRoutes = require("./routes/googleRating");
const menuRoutes = require("./routes/menu");
const dailyMenuRoutes = require("./routes/dailyMenu");
const { errorHandler } = require("./middleware/errorHandler");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ ok: true, message: "Server is running" });
});

app.use("/api/google-rating", googleRatingRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/daily-menu", dailyMenuRoutes);
app.use(errorHandler);

// CRON jobs
const { saveGoogleLocalRating, syncGoogleLocalRatingIfNeeded } = require("./services/google_rating");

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
