require("dotenv").config();
const admin = require("firebase-admin");
const { getFirestore } = require("firebase-admin/firestore");
const { getMenuItemById } = require("./menu");

const FIRESTORE_DATABASE_ID = "euphoria-db";
const DAILY_MENU_COLLECTION = "dailyMenu";
const TIMEZONE = "Europe/Bratislava";

const WEEKDAYS = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
];

const WEEKDAY_LABELS = {
  monday: "Pondelok",
  tuesday: "Utorok",
  wednesday: "Streda",
  thursday: "Štvrtok",
  friday: "Piatok",
};

const EN_WEEKDAY_TO_KEY = {
  Monday: "monday",
  Tuesday: "tuesday",
  Wednesday: "wednesday",
  Thursday: "thursday",
  Friday: "friday",
};

const getDb = () => getFirestore(admin.app(), FIRESTORE_DATABASE_ID);

function normalizeDay(day) {
  return day?.toString().trim().toLowerCase();
}

function assertValidDay(day) {
  const normalizedDay = normalizeDay(day);

  if (!WEEKDAYS.includes(normalizedDay)) {
    throw new Error("Invalid daily menu day.");
  }

  return normalizedDay;
}

function getTodayDayKey(date = new Date()) {
  const weekdayName = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    timeZone: TIMEZONE,
  }).format(date);

  return EN_WEEKDAY_TO_KEY[weekdayName] || null;
}

function normalizeItems(items) {
  if (!Array.isArray(items)) {
    throw new Error("Daily menu items must be an array.");
  }

  if (items.length > 5) {
    throw new Error("Daily menu can contain at most 5 items.");
  }

  return items.map((item) => ({
    mainDishId: item.mainDishId?.toString().trim(),
    sideDishId: item.sideDishId?.toString().trim() || "",
    price: Number(item.price),
  }));
}

async function validateDailyMenuItems(items) {
  const normalizedItems = normalizeItems(items);

  for (const item of normalizedItems) {
    if (!item.mainDishId) {
      throw new Error("Daily menu item must include mainDishId.");
    }

    if (!Number.isFinite(item.price) || item.price < 0) {
      throw new Error("Daily menu price must be a valid number.");
    }

    const mainDish = await getMenuItemById(item.mainDishId);

    if (!mainDish || mainDish.category !== "hlavne") {
      throw new Error("Daily menu main dish must exist in category hlavne.");
    }

    if (item.sideDishId) {
      const sideDish = await getMenuItemById(item.sideDishId);

      if (!sideDish || sideDish.category !== "prilohy") {
        throw new Error("Daily menu side dish must exist in category prilohy.");
      }
    }
  }

  return normalizedItems;
}

async function expandDailyMenuItems(items) {
  const expandedItems = await Promise.all(
    items.map(async (item, index) => {
      const [mainDish, sideDish] = await Promise.all([
        getMenuItemById(item.mainDishId),
        item.sideDishId ? getMenuItemById(item.sideDishId) : Promise.resolve(null),
      ]);

      return {
        id: `${item.mainDishId}-${item.sideDishId || "no-side"}-${index + 1}`,
        mainDishId: item.mainDishId,
        sideDishId: item.sideDishId || "",
        price: item.price,
        mainDish,
        sideDish,
      };
    })
  );

  return expandedItems.filter((item) => item.mainDish);
}

async function getDailyMenuByDay(day) {
  const dayKey = assertValidDay(day);
  const doc = await getDb().collection(DAILY_MENU_COLLECTION).doc(dayKey).get();
  const data = doc.exists ? doc.data() : { day: dayKey, items: [] };

  return {
    day: dayKey,
    label: WEEKDAY_LABELS[dayKey],
    items: await expandDailyMenuItems(data.items || []),
    lastUpdated: data.lastUpdated || null,
    timezone: data.timezone || TIMEZONE,
  };
}

async function getAllDailyMenus() {
  return Promise.all(WEEKDAYS.map((day) => getDailyMenuByDay(day)));
}

async function getTodayDailyMenu() {
  const dayKey = getTodayDayKey();

  if (!dayKey) {
    return {
      day: null,
      label: null,
      items: [],
      isWorkingDay: false,
      timezone: TIMEZONE,
    };
  }

  const dailyMenu = await getDailyMenuByDay(dayKey);

  return {
    ...dailyMenu,
    isWorkingDay: true,
  };
}

async function updateDailyMenu(day, items) {
  const dayKey = assertValidDay(day);
  const validatedItems = await validateDailyMenuItems(items);
  const dailyMenu = {
    day: dayKey,
    items: validatedItems,
    lastUpdated: admin.firestore.FieldValue.serverTimestamp(),
    timezone: TIMEZONE,
  };

  await getDb().collection(DAILY_MENU_COLLECTION).doc(dayKey).set(dailyMenu);

  return getDailyMenuByDay(dayKey);
}

module.exports = {
  DAILY_MENU_COLLECTION,
  TIMEZONE,
  WEEKDAYS,
  WEEKDAY_LABELS,
  getAllDailyMenus,
  getDailyMenuByDay,
  getTodayDailyMenu,
  updateDailyMenu,
};
