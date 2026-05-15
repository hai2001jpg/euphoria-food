import { apiUrl } from "@/lib/apiUrl";

async function readJsonResponse(response) {
  const payload = await response.json().catch(() => null);

  if (!response.ok || payload?.ok === false) {
    throw new Error(payload?.message || "Request failed.");
  }

  return payload?.data;
}

export async function fetchMenuItem(id) {
  const response = await fetch(apiUrl(`/api/menu/${encodeURIComponent(id)}`));
  return readJsonResponse(response);
}

export async function fetchMenuItems({ search } = {}) {
  const params = new URLSearchParams();
  const searchTerm = search?.toString().trim();

  if (searchTerm) {
    params.set("search", searchTerm);
  }

  const queryString = params.toString();
  const response = await fetch(apiUrl(`/api/menu${queryString ? `?${queryString}` : ""}`));

  return readJsonResponse(response);
}

export async function createMenuItem(formData, token) {
  const response = await fetch(apiUrl("/api/menu"), {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  return readJsonResponse(response);
}

export async function updateMenuItem(id, formData, token) {
  const response = await fetch(apiUrl(`/api/menu/${id}`), {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  return readJsonResponse(response);
}

export async function deleteMenuItem(id, token) {
  const response = await fetch(apiUrl(`/api/menu/${id}`), {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return readJsonResponse(response);
}
