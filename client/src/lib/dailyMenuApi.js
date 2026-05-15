import { apiUrl } from "@/lib/apiUrl";

async function readJsonResponse(response) {
  const payload = await response.json().catch(() => null);

  if (!response.ok || payload?.ok === false) {
    throw new Error(payload?.message || "Request failed.");
  }

  return payload?.data;
}

export async function fetchDailyMenuByDay(day) {
  const response = await fetch(apiUrl(`/api/daily-menu/${day}`));
  return readJsonResponse(response);
}

export async function fetchTodayDailyMenu() {
  const response = await fetch(apiUrl("/api/daily-menu/today"));
  return readJsonResponse(response);
}

export async function updateDailyMenu(day, items, token) {
  const response = await fetch(apiUrl(`/api/daily-menu/${day}`), {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ items }),
  });

  return readJsonResponse(response);
}
