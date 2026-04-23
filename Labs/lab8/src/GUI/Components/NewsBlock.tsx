import { useEffect, useState } from "react";
import { getNewsListByCategoryId } from "../../DAL/NewsService";
//import type { NewsBlockData } from "../../models/NewsCategoryData";
import type { NewsDataForHomePage } from "../../models/NewsData";
import NewsItem from "./NewsItem";

type Props = {
  categoryId: number;
  categoryName: string;
};

export default function NewsBlock({ categoryId, categoryName }: Props) {
  const [newsList, setNewsList] = useState<NewsDataForHomePage[]>([]);

  useEffect(() => {
    getNewsListByCategoryId(categoryId).then(setNewsList);
  }, [categoryId]);

  return (
    <div className="container">
      <a href="#">
        <h3 className="news-title">
          <span>{categoryName}</span>
        </h3>
      </a>
      <div className="row">
        {newsList.map((item) => (
          <div className="col-12 col-sm-6 col-md-4" key={item.id}>
            <NewsItem
              id={item.id}
              thumbnail={item.thumbnail}
              title={item.title}
              content={item.content}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
