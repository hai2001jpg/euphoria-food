const express = require("express");
const {
  addMenuItem,
  editMenuItem,
  getMenuItem,
  listMenuItems,
  removeMenuItem,
} = require("../controllers/menuController");
const { requireAdmin, verifyFirebaseToken } = require("../middleware/auth");
const { uploadMenuImage } = require("../middleware/upload");

const router = express.Router();

const adminOnly = [verifyFirebaseToken, requireAdmin];

router.get("/", listMenuItems);
router.get("/:id", getMenuItem);
router.post("/", adminOnly, uploadMenuImage.single("image"), addMenuItem);
router.put("/:id", adminOnly, uploadMenuImage.single("image"), editMenuItem);
router.delete("/:id", adminOnly, removeMenuItem);

module.exports = router;
