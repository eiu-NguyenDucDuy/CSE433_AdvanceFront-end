import type { ProductData } from "../models/ProductData";
import {
  calculateInventoryValue,
  filterByCategory,
  validateProductPrice,
} from "./productUtils";

const mockProducts: ProductData[] = [
  {
    id: 1,
    title: "Product A",
    thumbnail: "",
    price: "1.000",
    summary: "",
    description: "",
    stock: 2,
    categoryId: 1,
  },
  {
    id: 2,
    title: "Product B",
    thumbnail: "",
    price: "2.000",
    summary: "",
    description: "",
    stock: 1,
    categoryId: 2,
  },
];

describe("caluculateInventoryValue", () => {
  test("should return total inventory value", () => {
    const result = calculateInventoryValue(mockProducts);
    expect(result).toBe(4000);
  });

  test("should return 0 for empty array", () => {
    const result = calculateInventoryValue([]);
    expect(result).toBe(0);
  });
});

describe("filterByCategory", () => {
  test("should return products matching categoryId", () => {
    const result = filterByCategory(mockProducts, 1);

    expect(result).toEqual([
      {
        id: 1,
        title: "Product A",
        thumbnail: "",
        price: "1.000",
        summary: "",
        description: "",
        stock: 2,
        categoryId: 1,
      },
    ]);
  });

  test("should return empty array if no match", () => {
    const result = filterByCategory(mockProducts, 99);
    expect(result).toEqual([]);
  });
});

describe("validateProductPrice", () => {
  test("should return true if price > 0", () => {
    expect(validateProductPrice(100)).toBe(true);
  });

  test("should throw error if price <= 0", () => {
    expect(() => validateProductPrice(0)).toThrow(
      "Price must be greater than 0",
    );

    expect(() => validateProductPrice(-99)).toThrow(
      "Price must be greater than 0",
    );
  });
});
