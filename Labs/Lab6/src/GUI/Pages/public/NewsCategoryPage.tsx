import { useEffect, useState } from "react";
import { getFullNewsList } from "../../../DAL/NewsService";
import NewsItem from "../../Components/NewsItem";
import type { NewsDataForHomePage } from "../../../models/NewsData";

export default function NewsCategoryPage() {
  const [newsList, setNewsList] = useState<NewsDataForHomePage[]>([]);

  useEffect(() => {
    getFullNewsList().then(setNewsList);
  }, []);

  return (
    <div>
      <main>
        <div className="container">
          <h1 className="entry-title">
            <span>Tin tức</span>
          </h1>
          <div className="row tin-tuc-group">
            {newsList.map((item) => (
              <div className="col-12 col-sm-6 col-md-3" key={item.id}>
                <NewsItem
                  id={item.id}
                  thumbnail={item.thumbnail}
                  title={item.title}
                  content={item.content}
                />
              </div>
            ))}
          </div>
          <div className="pagination-group">
            <ul className="pagination justify-content-center">
              <li className="page-item disabled">
                <a
                  className="page-link"
                  href="#"
                  tabIndex={-1}
                  aria-disabled="true"
                >
                  Trước
                </a>
              </li>
              <li className="page-item active">
                <a className="page-link">1</a>
              </li>
              <li className="page-item disabled">
                <a className="page-link" href="#">
                  Sau
                </a>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
