const {
  createMenuItem,
  deleteMenuItem,
  getAllMenuItems,
  getMenuItemById,
  replaceMenuItemImage,
  updateMenuItem,
  uploadMenuImage,
} = require("../services/menu");

function parseJsonArray(value, fieldName) {
  if (value === undefined || value === "") {
    return [];
  }

  if (Array.isArray(value)) {
    return value;
  }

  try {
    const parsedValue = JSON.parse(value);

    if (!Array.isArray(parsedValue)) {
      throw new Error(`${fieldName} must be an array.`);
    }

    return parsedValue;
  } catch (error) {
    throw new Error(`${fieldName} must be a valid JSON array.`);
  }
}

function toNumber(value, fieldName) {
  const numberValue = Number(value);

  if (!Number.isFinite(numberValue)) {
    throw new Error(`${fieldName} must be a valid number.`);
  }

  return numberValue;
}

function toRequiredString(value, fieldName) {
  const stringValue = value?.toString().trim();

  if (!stringValue) {
    throw new Error(`${fieldName} is required.`);
  }

  return stringValue;
}

function buildMenuPayload(body) {
  return {
    id: toRequiredString(body.id, "id"),
    name: body.name,
    description: body.description,
    price: toNumber(body.price, "price"),
    category: body.category,
    ingredients: parseJsonArray(body.ingredients, "ingredients"),
    alergens: parseJsonArray(body.alergens, "alergens"),
  };
}

function buildUpdatePayload(body) {
  const payload = {};

  if (body.name !== undefined) {
    payload.name = body.name;
  }

  if (body.description !== undefined) {
    payload.description = body.description;
  }

  if (body.price !== undefined) {
    payload.price = toNumber(body.price, "price");
  }

  if (body.category !== undefined) {
    payload.category = body.category;
  }

  if (body.ingredients !== undefined) {
    payload.ingredients = parseJsonArray(body.ingredients, "ingredients");
  }

  if (body.alergens !== undefined) {
    payload.alergens = parseJsonArray(body.alergens, "alergens");
  }

  return payload;
}

async function listMenuItems(req, res, next) {
  try {
    const menuItems = await getAllMenuItems(req.query.search);

    return res.json({
      ok: true,
      data: menuItems,
    });
  } catch (error) {
    return next(error);
  }
}

async function getMenuItem(req, res, next) {
  try {
    const menuItem = await getMenuItemById(req.params.id);

    if (!menuItem) {
      return res.status(404).json({
        ok: false,
        message: "Menu item not found.",
      });
    }

    return res.json({
      ok: true,
      data: menuItem,
    });
  } catch (error) {
    return next(error);
  }
}

async function addMenuItem(req, res, next) {
  try {
    const payload = buildMenuPayload(req.body);
    const uploadedImage = await uploadMenuImage(req.file);
    const menuItem = await createMenuItem({
      ...payload,
      imageUrl: uploadedImage.imageUrl,
      imagePath: uploadedImage.imagePath,
    });

    return res.status(201).json({
      ok: true,
      data: menuItem,
    });
  } catch (error) {
    return next(error);
  }
}

async function editMenuItem(req, res, next) {
  try {
    const id = req.params.id;
    const existingMenuItem = await getMenuItemById(id);

    if (!existingMenuItem) {
      return res.status(404).json({
        ok: false,
        message: "Menu item not found.",
      });
    }

    const payload = buildUpdatePayload(req.body);

    if (req.file) {
      const uploadedImage = await replaceMenuItemImage(existingMenuItem, req.file);
      payload.imageUrl = uploadedImage.imageUrl;
      payload.imagePath = uploadedImage.imagePath;
    }

    const menuItem = await updateMenuItem(id, payload);

    return res.json({
      ok: true,
      data: menuItem,
    });
  } catch (error) {
    return next(error);
  }
}

async function removeMenuItem(req, res, next) {
  try {
    await deleteMenuItem(req.params.id);

    return res.json({
      ok: true,
      data: {
        id: req.params.id,
      },
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  addMenuItem,
  editMenuItem,
  getMenuItem,
  listMenuItems,
  removeMenuItem,
};
