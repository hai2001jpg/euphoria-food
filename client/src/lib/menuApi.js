async function readJsonResponse(response) {
  const payload = await response.json().catch(() => null);

  if (!response.ok || payload?.ok === false) {
    throw new Error(payload?.message || "Request failed.");
  }

  return payload?.data;
}

export async function fetchMenuItems() {
  const response = await fetch("/api/menu");
  return readJsonResponse(response);
}

export async function createMenuItem(formData, token) {
  const response = await fetch("/api/menu", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  return readJsonResponse(response);
}

export async function updateMenuItem(id, formData, token) {
  const response = await fetch(`/api/menu/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  return readJsonResponse(response);
}

export async function deleteMenuItem(id, token) {
  const response = await fetch(`/api/menu/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return readJsonResponse(response);
}
