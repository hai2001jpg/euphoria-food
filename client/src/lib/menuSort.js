export function compareMenuItemIds(firstId, secondId) {
  return (firstId || "").toString().localeCompare(
    (secondId || "").toString(),
    "sk",
    { numeric: true, sensitivity: "base" }
  );
}
