const express = require("express");
const multer = require("multer");
const {
  uploadMenuImage,
  createMenuItem,
  getAllMenuItems,
} = require("../services/menu");

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
});

// POST /api/menu - Create new menu item with image upload
router.post("/", upload.single("image"), async (req, res) => {
  try {
    // text data from form
    const {
      id,
      name,
      description,
      price,
      category,
      ingredients,
      alergens,
    } = req.body;

    // upload img to Firebase Storage
    const uploadedImage = await uploadMenuImage(req.file);
    // create menu item
    const menuItem = await createMenuItem({
      id: Number(id),
      name,
      description,
      price: Number(price),
      category,
      ingredients: JSON.parse(ingredients || "[]"),
      alergens: JSON.parse(alergens || "[]"),
      imageUrl: uploadedImage.imageUrl,
      imagePath: uploadedImage.imagePath,
    });

    return res.status(201).json({
      ok: true,
      data: menuItem,
    });

  } catch (error) {
    return res.status(500).json({
      ok: false,
      message: error.message,
    });
  }
});

// GET /api/menu - Get all menu items
router.get("/", async (req, res) => {
  try {
    const menuItems = await getAllMenuItems();
    return res.json({
      ok: true,
      data: menuItems,
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      message: error.message,
    });
  }
});

module.exports = router;
