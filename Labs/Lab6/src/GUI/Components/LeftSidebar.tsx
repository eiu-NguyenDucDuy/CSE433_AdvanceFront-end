import { Link } from "react-router-dom";

export default function LeftSidebar() {
  return (
    <div className="col-md-2 sidebar">
      {/* Logo */}
      <div className="logo">
        <i className="fas fa-crown" /> ADMIN
      </div>
      {/* Navigation Menu */}
      <nav className="nav-menu">
        <ul className="nav flex-column">
          <li className="nav-item">
            <Link className="nav-link active" to="/admin/dashboard">
              <i className="fas fa-tachometer-alt" /> Dashboard
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/admin/categories">
              <i className="fas fa-list" /> Category Management
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/admin/products">
              {" "}
              <i className="fas fa-box" /> Product Management{" "}
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
