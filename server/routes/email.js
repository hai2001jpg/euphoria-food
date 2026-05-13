const express = require("express");
const router = express.Router();
const {
  sendContactEmail,
} = require("../services/email");

app.post("/api/contact", async (req, res) => {
    try {
      const { email, subject, message, } = req.body;

      await sendContactEmail({email, subject, message,});

      return res.json({
        ok: true,
        message: "Email sent successfully.",
      });

    } catch (error) {
      return res.status(500).json({
        ok: false,
        message: error.message,
      });
    }
  }
);

module.exports = router;