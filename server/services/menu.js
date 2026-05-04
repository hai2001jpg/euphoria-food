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

/* Upload menu item image to Firebase Storage. */
async function uploadMenuImage(file) {
  if (!file) {
    throw new Error("Image file is missing.");
  }

  // Unique image filename
  const fileName = `menu/${Date.now()}-${file.originalname}`;

  // Storage file reference
  const storageFile = getBucket().file(fileName);

  // upload image buffer to Firebase Storage
  await storageFile.save(file.buffer, {
    metadata: {
      contentType: file.mimetype,
    },
  });

  // Make image publicly accessible
  await storageFile.makePublic();
  // Public image URL
  const imageUrl = `https://storage.googleapis.com/${getBucket().name}/${fileName}`;

  return {
    imageUrl,
    imagePath: fileName,
  };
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
    id === undefined ||
    !name ||
    !description ||
    price === undefined ||
    !category
  ) {
    throw new Error("Missing required fields.");
  }

  // menu item object
  const menuItem = {
    id,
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
  await getDb().collection(MENU_COLLECTION).doc(id.toString()).set(menuItem);

  return menuItem;
}

/* get all menu items */
async function getAllMenuItems() {
  // fetch entire collection
  const snapshot = await getDb().collection(MENU_COLLECTION).orderBy("id").get();

  // convert Firestore docs to array
  return snapshot.docs.map((doc) => ({
    firestoreId: doc.id,
    ...doc.data(),
  }));
}

/* get single menu item by ID */
async function getMenuItemById(id) {
  // Retrieve Firestore document
  const doc = await getDb().collection(MENU_COLLECTION).doc(id.toString()).get();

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
  // Update timestamp automatically
  updatedData.lastUpdated = admin.firestore.FieldValue.serverTimestamp();
  // add timezone metadata
  updatedData.timezone = TIMEZONE;
  // update Firestore document
  await getDb().collection(MENU_COLLECTION).doc(id.toString()).update(updatedData);
}

/* delete item and its image */
async function deleteMenuItem(id) {

  // retrieve Firestore document
  const doc = await getDb()
    .collection(MENU_COLLECTION)
    .doc(id.toString())
    .get();

  if (!doc.exists) {
    throw new Error("Item not found.");
  }

  const data = doc.data();

  // delete image from Firebase Storage
  if (data.imagePath) {
    try {
      await getBucket().file(data.imagePath).delete();
    } catch (error) {
      console.error(
        "Failed to delete image from storage:",
        error.message
      );
    }
  }

  // delete Firestore document
  await db.collection(MENU_COLLECTION).doc(id.toString()).delete();
}

module.exports = {
  FIRESTORE_DATABASE_ID,
  MENU_COLLECTION,
  TIMEZONE,

  uploadMenuImage,
  createMenuItem,
  getAllMenuItems,
  getMenuItemById,
  updateMenuItem,
  deleteMenuItem,
};