import type { NewsData, NewsDataForHomePage } from "../models/NewsData";

const newsList: NewsData[] = [
  {
    id: 1,
    title: "Intel Ra mắt CPU Core I9-10900K 10 nhân 20 luồng Max 5.3Ghz",
    content:
      "Intel Core i9-10900K thuộc dòng vi xử lý cho phép mở khoá hệ số nhân, hỗ trợ ép xung, xung...",
    thumbnail: "/assests/2068314-1024x476.jpg",
    publishedDate: "2026-01-24",
    createdById: "admin",
  },
  {
    id: 2,
    title: "Bo mạch chủ AMD B550 ra mắt vào tháng 6",
    content:
      "Đầu năm nay, có thông tin rằng AMD sẽ bắt đầu sản xuất hàng loạt chipset B550 và A520 vào...",
    thumbnail: "/assests/2-CPU-Moi-cua-AMD-se-gia-nhap-dong-Ryzen-3000-1.png",
    publishedDate: "2026-01-24",
    createdById: "admin",
  },
  {
    id: 3,
    title: "Card NVIDIA GeForce RTX-3000 series Sẽ ra mắt vào tháng 9/2020",
    content:
      "Như chúng ta đã biết NVIDIA đã giới thiệu cấu trúc Ampere sử dụng trên card đồ họa mới của...",
    thumbnail: "/assests/nvidia-rtx-3080-ti-1140x570-1-1024x512-1.jpg",
    publishedDate: "2026-01-24",
    createdById: "admin",
  },
];

export function getNewsListByCategoryId(
  categoryId: number,
): Promise<NewsDataForHomePage[]> {
  console.log(categoryId);
  return new Promise((resolve) =>
    setTimeout(
      () =>
        resolve(
          newsList.map((n) => ({
            id: n.id,
            thumbnail: n.thumbnail,
            title: n.title,
            content: n.content,
          })),
        ),
      100,
    ),
  );
}

export function getFullNewsList(): Promise<NewsData[]> {
  return new Promise((resolve) => setTimeout(() => resolve(newsList), 100));
}
