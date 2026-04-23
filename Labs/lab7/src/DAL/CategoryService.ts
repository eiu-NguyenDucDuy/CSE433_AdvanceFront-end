import type { ProductCategoryData } from "../models/ProductCategoryData";

const API_URL = "http://localhost:3001/categories";

export async function getCategoryList(): Promise<ProductCategoryData[]> {
  const response = await fetch(API_URL);
  return response.json();
}

export async function getCategoryById(
  id: number,
): Promise<ProductCategoryData | undefined> {
  const response = await fetch(`${API_URL}/${id}`);
  return response.json();
}
