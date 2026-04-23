import type { ProductData } from "../models/ProductData";

export function calculateInventoryValue(products: ProductData[]): number {
  if (!products.length) return 0;

  return products.reduce((total, product) => {
    const price = Number(product.price.replace(/\./g, ""));
    return total + price * product.stock;
  }, 0);
}

export function filterByCategory(
  products: ProductData[],
  categoryId: number,
): ProductData[] {
  return products.filter((p) => p.categoryId === categoryId);
}

export function validateProductPrice(price: number): boolean {
  if (price <= 0) {
    throw new Error("Price must be greater than 0");
  }
  return true;
}
