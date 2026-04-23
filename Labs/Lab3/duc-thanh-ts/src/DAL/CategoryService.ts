import type { ProductCategoryData } from "../models/ProductCategoryData";

const categories: ProductCategoryData[] = [
  {
    id: 1,
    categoryName: "Laptop",
    description: "Laptop new & old",
    createdAt: "2026-01-24",
    createdById: "admin",
  },
  {
    id: 2,
    categoryName: "PC",
    description: "Computer case",
    createdAt: "2026-01-25",
    createdById: "admin",
  },
];

export function getCategoryList(): Promise<ProductCategoryData[]> {
  return new Promise((resolve) => setTimeout(() => resolve(categories), 100));
}

export function getCategoryById(
  id: number,
): Promise<ProductCategoryData | undefined> {
  return new Promise((resolve) =>
    setTimeout(() => resolve(categories.find((c) => c.id === id)), 100),
  );
}
