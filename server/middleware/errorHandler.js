const multer = require("multer");

function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  if (error instanceof multer.MulterError) {
    return res.status(400).json({
      ok: false,
      message: error.message,
    });
  }

  const notFoundMessages = [
    "Item not found.",
  ];

  const validationMessages = [
    "Missing required fields.",
    "id is required.",
    "Invalid daily menu day.",
    "Daily menu items must be an array.",
    "Daily menu can contain at most 5 items.",
    "Daily menu item must include mainDishId.",
    "Daily menu price must be a valid number.",
    "Daily menu main dish must exist in category hlavne.",
    "Daily menu side dish must exist in category prilohy.",
    "Image file is missing.",
    "Unsupported image type.",
    "price must be a valid number.",
    "ingredients must be a valid JSON array.",
    "alergens must be a valid JSON array.",
  ];

  const status = notFoundMessages.includes(error.message)
    ? 404
    : validationMessages.includes(error.message)
      ? 400
      : 500;

  return res.status(status).json({
    ok: false,
    message: error.message || "Internal server error.",
  });
}

module.exports = {
  errorHandler,
};
