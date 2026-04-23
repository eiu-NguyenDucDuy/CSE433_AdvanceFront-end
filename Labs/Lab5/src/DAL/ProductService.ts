import type {
  ProductData,
  ProductDataForHomePage,
} from "../models/ProductData";

const products: ProductData[] = [
  {
    id: 1,
    title: "Ghế công thái học màu trắng",
    thumbnail: "/assests/1.png",
    price: "1.500.000",
    summary: "Ghế công thái học",
    description: "",
    stock: 10,
    categoryId: 1,
  },
  {
    id: 2,
    title: "Ghế công thái học màu trắng",
    thumbnail: "/assests/1.png",
    price: "1.550.000",
    summary: "Ghế công thái học 2",
    description: "",
    stock: 5,
    categoryId: 2,
  },
];

export function getProductListByCategoryId(
  categoryId: number,
): Promise<ProductDataForHomePage[]> {
  return new Promise((resolve) =>
    setTimeout(
      () =>
        resolve(
          products
            .filter((p) => p.categoryId === categoryId)
            .map((p) => ({
              id: p.id,
              title: p.title,
              thumbnail: p.thumbnail,
              price: p.price,
              summary: p.summary,
            })),
        ),
      100,
    ),
  );
}

export function getFullProductList(): Promise<ProductData[]> {
  return new Promise((resolve) => setTimeout(() => resolve(products), 100));
}
