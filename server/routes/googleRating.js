const express = require("express");
const {
  getStoredGoogleLocalRating,
  saveGoogleLocalRating,
} = require("../services/google_rating");

const router = express.Router();

// GET /api/google-rating - Fetch and save current Google rating
router.get("/", async (req, res) => {
  try {
    const data = await saveGoogleLocalRating();

    return res.json({
      ok: true,
      data,
    });
  } catch (error) {
    const statusCode = error.statusCode
      || (error.message.includes("SERP_API_KEY") ? 500 : 502);

    return res.status(statusCode).json({
      ok: false,
      message: error.message,
    });
  }
});

// GET /api/google-rating/stored - Get stored rating from Firestore
router.get("/stored", async (req, res) => {
  try {
    const data = await getStoredGoogleLocalRating();

    if (!data) {
      return res.status(404).json({
        ok: false,
        message: "No stored rating found in Firestore",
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

module.exports = router;
