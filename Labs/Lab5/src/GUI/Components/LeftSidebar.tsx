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
            <a className="nav-link active" href="#dashboard">
              <i className="fas fa-tachometer-alt" /> Dashboard
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#category">
              <i className="fas fa-list" /> Category Management
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#product">
              {" "}
              <i className="fas fa-box" /> Product Management{" "}
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}
