const express = require("express");
const {
    getStoredGoogleMapsReviews,
    saveGoogleMapsReviews,
} = require("../services/google_reviews");
const router = express.Router();

// GET /api/google-reviews - fetch and save current Google reviews
router.get("/", async(req, res) => {
    try {
        const data = await saveGoogleMapsReviews();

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

// GET /api/google-reviews/stored - get stored reviews from Firestore
router.get("/stored", async(req, res) => {
    try {
        const data = await getStoredGoogleMapsReviews();

        if(!data) {
            return res.status(404).json({
                ok: false, 
                message: "No stored reviews found in Firestore",
            });
        }

        return res.json({
            ok: true,
            data,
        });
    } catch(error) {
        return res.status(500).json({
            ok: false,
            message: error.message,
        });
    }
});

module.exports = router;