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

const DEFAULT_CORS_ORIGINS = [
  "http://localhost:5173",
  "https://demo-euphoria.onrender.com",
];

function getCorsOrigins() {
  const configuredOrigins = (process.env.CORS_ORIGIN || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  return configuredOrigins.length > 0 ? configuredOrigins : DEFAULT_CORS_ORIGINS;
}

const googleRatingRoutes = require("./routes/googleRating");
const googleReviewsRoutes = require("./routes/google_reviews");
const menuRoutes = require("./routes/menu");
const dailyMenuRoutes = require("./routes/dailyMenu");
const { errorHandler } = require("./middleware/errorHandler");

const app = express();
app.use(cors({
  origin: getCorsOrigins(),
}));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ ok: true, message: "Server is running" });
});

app.use("/api/google-rating", googleRatingRoutes);
app.use("/api/google-reviews", googleReviewsRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/daily-menu", dailyMenuRoutes);
app.use(errorHandler);

// CRON jobs
const { saveGoogleLocalRating, syncGoogleLocalRatingIfNeeded } = require("./services/google_rating");
const { saveGoogleMapsReviews, syncGoogleMapsReviewsIfNeeded } = require("./services/google_reviews");
const TIMEZONE = "Europe/Bratislava";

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
    timezone: TIMEZONE,
  }
);

cron.schedule(
  "15 3 * * *", // start cron job every day at 3:15 AM
  async () => {
    try {
      const data = await saveGoogleMapsReviews();
      console.log(
        `[cron] Google Maps reviews synced successfully for ${data.syncDate}.`
      );
    } catch (error) {
      console.error("[cron] Failed to sync Google Maps reviews:", error.message);
    }
  },
  {
    timezone: TIMEZONE,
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

 syncGoogleMapsReviewsIfNeeded()
  .then((data) => {
    console.log(
      `[startup] Google Maps reviews is ready for ${data.syncDate}.`
    );
  })
  .catch((error) => {
    console.error("[startup] Failed to prepare Google Maps reviews:", error.message);
  }) 

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
