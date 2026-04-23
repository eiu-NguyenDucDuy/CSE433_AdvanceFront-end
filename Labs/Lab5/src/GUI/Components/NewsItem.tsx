import { Link, NavLink } from "react-router-dom";
import type { NewsDataForHomePage } from "../../models/NewsData";

export default function NewsItem({
  id,
  thumbnail,
  title,
  content,
}: NewsDataForHomePage) {
  return (
    <article className="news-item">
      <Link to={`/news/${id}`}>
        <div>
          <img className="img-fluid" src={thumbnail} alt={title} />
        </div>
        <div className="news-sub-title">{title}</div>
      </Link>
      <div className="news-excerpt">{content}</div>
      <NavLink
        className="btn btn-outline-primary"
        to={`/news/${id}`}
        role="button"
      >
        Xem thêm
      </NavLink>
    </article>
  );
}
