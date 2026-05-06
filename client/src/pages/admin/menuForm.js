export const initialMenuForm = {
  id: "",
  name: "",
  description: "",
  price: "",
  category: "hlavne",
  ingredients: "",
  alergens: "",
  image: null,
  imageUrl: "",
};

export const categoryOptions = [
  { value: "hlavne", label: "Hlavné" },
  { value: "polievky", label: "Polievky" },
  { value: "sushi", label: "Sushi" },
  { value: "prilohy", label: "Prílohy" },
];

export function splitList(value) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function joinList(value) {
  if (!Array.isArray(value)) {
    return "";
  }

  return value.join(", ");
}

export function buildCreateMenuFormData(form) {
  const formData = new FormData();

  formData.append("id", form.id.trim());
  formData.append("name", form.name);
  formData.append("description", form.description);
  formData.append("price", form.price);
  formData.append("category", form.category);
  formData.append("ingredients", JSON.stringify(splitList(form.ingredients)));
  formData.append("alergens", JSON.stringify(splitList(form.alergens)));
  formData.append("image", form.image);

  return formData;
}

export function buildUpdateMenuFormData(form) {
  const formData = new FormData();

  formData.append("name", form.name);
  formData.append("description", form.description);
  formData.append("price", form.price);
  formData.append("category", form.category);
  formData.append("ingredients", JSON.stringify(splitList(form.ingredients)));
  formData.append("alergens", JSON.stringify(splitList(form.alergens)));

  if (form.image) {
    formData.append("image", form.image);
  }

  return formData;
}
