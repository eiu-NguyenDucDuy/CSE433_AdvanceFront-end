import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getFullNewsList } from "../../../DAL/NewsService";
import type { NewsData } from "../../../models/NewsData";

export default function NewsDetailsPage() {
  const { id } = useParams();
  const [news, setNews] = useState<NewsData | null>(null);

  useEffect(() => {
    if (!id) return;

    getFullNewsList().then((newsList) => {
      const foundNews = newsList.find((n) => n.id === Number(id));
      setNews(foundNews ?? null);
    });
  }, [id]);

  if (!news) {
    return (
      <div className="container text-center">
        <h2>News not found</h2>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div>
        <img className="img-fluid" src={news.thumbnail} alt={news.title} />
      </div>
      <div className="news-sub-title">{news.title}</div>
      <div className="news-excerpt">{news.content}</div>
    </div>
  );
}
