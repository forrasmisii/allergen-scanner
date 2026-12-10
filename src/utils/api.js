const BASE_URL = "https://world.openfoodfacts.org/api/v0/product";

/**
 * Fetches product data from Open Food Facts by barcode.
 * Returns null if product not found.
 */
export async function fetchProduct(barcode) {
  const response = await fetch(`${BASE_URL}/${barcode}.json`);
  if (!response.ok) throw new Error("Network error");

  const data = await response.json();
  if (data.status !== 1) return null;

  const p = data.product;
  return {
    barcode,
    name: p.product_name || p.product_name_hu || p.product_name_en || "Unknown product",
    brand: p.brands || "",
    image: p.image_front_url || p.image_url || null,
    ingredientsText:
      p.ingredients_text_hu ||
      p.ingredients_text ||
      p.ingredients_text_en ||
      "",
    labelClaims: p.labels_tags || [],
  };
}
