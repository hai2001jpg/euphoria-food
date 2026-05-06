const {
  getAllDailyMenus,
  getDailyMenuByDay,
  getTodayDailyMenu,
  updateDailyMenu,
} = require("../services/dailyMenu");

async function listDailyMenus(req, res, next) {
  try {
    const dailyMenus = await getAllDailyMenus();

    return res.json({
      ok: true,
      data: dailyMenus,
    });
  } catch (error) {
    return next(error);
  }
}

async function getTodayMenu(req, res, next) {
  try {
    const dailyMenu = await getTodayDailyMenu();

    return res.json({
      ok: true,
      data: dailyMenu,
    });
  } catch (error) {
    return next(error);
  }
}

async function getMenuForDay(req, res, next) {
  try {
    const dailyMenu = await getDailyMenuByDay(req.params.day);

    return res.json({
      ok: true,
      data: dailyMenu,
    });
  } catch (error) {
    return next(error);
  }
}

async function saveMenuForDay(req, res, next) {
  try {
    const dailyMenu = await updateDailyMenu(req.params.day, req.body.items);

    return res.json({
      ok: true,
      data: dailyMenu,
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getMenuForDay,
  getTodayMenu,
  listDailyMenus,
  saveMenuForDay,
};
