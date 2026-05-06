const express = require("express");
const {
  getMenuForDay,
  getTodayMenu,
  listDailyMenus,
  saveMenuForDay,
} = require("../controllers/dailyMenuController");
const { requireAdmin, verifyFirebaseToken } = require("../middleware/auth");

const router = express.Router();

const adminOnly = [verifyFirebaseToken, requireAdmin];

router.get("/", listDailyMenus);
router.get("/today", getTodayMenu);
router.get("/:day", getMenuForDay);
router.put("/:day", adminOnly, saveMenuForDay);

module.exports = router;
