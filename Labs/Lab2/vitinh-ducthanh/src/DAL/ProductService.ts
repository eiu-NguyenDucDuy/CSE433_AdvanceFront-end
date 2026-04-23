import type { ProductDataForHomePage } from "../models/ProductData";

export function getProductListByCategoryId(categoryId: number): Promise<ProductDataForHomePage[]> {
    console.log(categoryId);
    return new Promise((resolve) =>
        setTimeout(
            () =>
                resolve([
                    {
                        id: 1,
                        thumbnail: "/assests/1.png",
                        summary: "Ghế công thái học",
                        title: "Ghế công thái học màu trắng",
                        price: "1.500.000",
                    },
                    {
                        id: 2,
                        thumbnail: "/assests/1.png",
                        summary: "Ghế công thái học 2",
                        title: "Ghế công thái học màu trắng",
                        price: "1.550.000",
                    },
                ]),
            100,
        ),
    );
}
