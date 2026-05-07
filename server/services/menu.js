require("dotenv").config();
const admin = require("firebase-admin");
const { getFirestore } = require("firebase-admin/firestore");

const FIRESTORE_DATABASE_ID = "euphoria-db";
const MENU_COLLECTION = "menu";
const TIMEZONE = "Europe/Bratislava";

const getDb = () => getFirestore(
  admin.app(),
  FIRESTORE_DATABASE_ID
);

const getBucket = () => admin.storage().bucket();

function normalizeMenuItemId(id) {
  return id === undefined || id === null ? "" : id.toString().trim();
}

function normalizeSearchValue(value) {
  return value
    ?.toString()
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") || "";
}

function compareMenuItemIds(firstItem, secondItem) {
  return normalizeMenuItemId(firstItem.id).localeCompare(
    normalizeMenuItemId(secondItem.id),
    "sk",
    { numeric: true, sensitivity: "base" }
  );
}

function normalizeFileName(fileName) {
  return fileName
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, "-")
    .replace(/-+/g, "-");
}

/* Upload menu item image to Firebase Storage. */
async function uploadMenuImage(file) {
  if (!file) {
    throw new Error("Image file is missing.");
  }

  const safeFileName = normalizeFileName(file.originalname);
  const fileName = `menu/${Date.now()}-${safeFileName}`;
  const storageFile = getBucket().file(fileName);

  await storageFile.save(file.buffer, {
    metadata: {
      contentType: file.mimetype,
    },
  });

  await storageFile.makePublic();

  const imageUrl = `https://storage.googleapis.com/${getBucket().name}/${fileName}`;

  return {
    imageUrl,
    imagePath: fileName,
  };
}

async function deleteMenuImageFile(imagePath) {
  if (!imagePath) {
    return;
  }

  await getBucket().file(imagePath).delete();
}

async function replaceMenuItemImage(menuItem, file) {
  const uploadedImage = await uploadMenuImage(file);

  if (menuItem.imagePath) {
    try {
      await deleteMenuImageFile(menuItem.imagePath);
    } catch (error) {
      console.error("Failed to delete old menu image:", error.message);
    }
  }

  return uploadedImage;
}

/* create new menu item */
async function createMenuItem(menuItemData) {

  // Destructure incoming data
  const {
    id,
    name,
    description,
    price,
    category,
    ingredients,
    alergens,
    imageUrl,
    imagePath,
  } = menuItemData;

  // required field validation
  if (
    !normalizeMenuItemId(id) ||
    !name ||
    !description ||
    price === undefined ||
    !category
  ) {
    throw new Error("Missing required fields.");
  }

  // menu item object
  const menuItem = {
    id: normalizeMenuItemId(id),
    name,
    description,
    price,
    category,
    ingredients: ingredients || [],
    alergens: alergens || [],
    imageUrl: imageUrl || "",
    imagePath: imagePath || "",
    lastUpdated: admin.firestore.FieldValue.serverTimestamp(),
    timezone: TIMEZONE,
  };
  // save document into Firestore collection
  await getDb().collection(MENU_COLLECTION).doc(menuItem.id).set(menuItem);

  return menuItem;
}

/* get all menu items */
async function getAllMenuItems(searchTerm) {
  // fetch entire collection
  const snapshot = await getDb().collection(MENU_COLLECTION).get();
  const normalizedSearchTerm = normalizeSearchValue(searchTerm);

  // convert Firestore docs to array
  return snapshot.docs
    .map((doc) => ({
      firestoreId: doc.id,
      ...doc.data(),
    }))
    .filter((item) => {
      if (!normalizedSearchTerm) {
        return true;
      }

      return normalizeSearchValue(item.name).includes(normalizedSearchTerm);
    })
    .sort(compareMenuItemIds);
}

/* get single menu item by ID */
async function getMenuItemById(id) {
  const menuItemId = normalizeMenuItemId(id);

  if (!menuItemId) {
    return null;
  }

  // Retrieve Firestore document
  const doc = await getDb().collection(MENU_COLLECTION).doc(menuItemId).get();

  if (!doc.exists) {
    return null;
  }

  return {
    firestoreId: doc.id,
    ...doc.data(),
  };
}

/* Update existing menu item. */
async function updateMenuItem(id, updatedData) {
  const menuItemId = normalizeMenuItemId(id);
  const existingMenuItem = await getMenuItemById(id);

  if (!existingMenuItem) {
    throw new Error("Item not found.");
  }

  // Update timestamp automatically
  updatedData.lastUpdated = admin.firestore.FieldValue.serverTimestamp();
  // add timezone metadata
  updatedData.timezone = TIMEZONE;
  // update Firestore document
  await getDb().collection(MENU_COLLECTION).doc(menuItemId).update(updatedData);

  return getMenuItemById(id);
}

/* delete item and its image */
async function deleteMenuItem(id) {
  const menuItemId = normalizeMenuItemId(id);

  // retrieve Firestore document
  const doc = await getDb()
    .collection(MENU_COLLECTION)
    .doc(menuItemId)
    .get();

  if (!doc.exists) {
    throw new Error("Item not found.");
  }

  const data = doc.data();

  if (data.imagePath) {
    try {
      await deleteMenuImageFile(data.imagePath);
    } catch (error) {
      console.error(
        "Failed to delete image from storage:",
        error.message
      );
    }
  }

  // delete Firestore document
  await getDb().collection(MENU_COLLECTION).doc(menuItemId).delete();
}

module.exports = {
  FIRESTORE_DATABASE_ID,
  MENU_COLLECTION,
  TIMEZONE,

  uploadMenuImage,
  createMenuItem,
  deleteMenuImageFile,
  getAllMenuItems,
  getMenuItemById,
  replaceMenuItemImage,
  updateMenuItem,
  deleteMenuItem,
};
