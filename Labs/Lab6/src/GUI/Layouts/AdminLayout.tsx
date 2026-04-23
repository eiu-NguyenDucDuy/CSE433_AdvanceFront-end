import { Outlet, useNavigate } from "react-router-dom";
import LeftSidebar from "../Components/LeftSidebar";
import { useAuth } from "../../context/auth/useAuth";

export default function AdminLayout() {
  const navigate = useNavigate();
  const { state, dispatch } = useAuth();

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    navigate("/admin/login");
  };

  return (
    <>
      <title>Admin Dashboard</title>
      {/* Bootstrap 4.6 CSS */}
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css"
      />
      {/* Font Awesome */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css"
      />
      <link rel="stylesheet" href="style.css" />

      <div className="container-fluid">
        <div className="row">
          {/* Left Sidebar */}
          <LeftSidebar />

          {/* Right Main Content */}
          <div className="col-md-10 main-content">
            {/* Top Bar */}
            <div className="top-bar">
              <div className="row align-items-center">
                <div className="col">
                  <h1 className="page-title">Dashboard</h1>
                  <nav aria-label="breadcrumb">
                    <ol className="breadcrumb">
                      <li className="breadcrumb-item">
                        <a href="#">Home</a>
                      </li>
                      <li
                        className="breadcrumb-item active"
                        aria-current="page"
                      >
                        Dashboard
                      </li>
                    </ol>
                  </nav>
                </div>

                {/* Avatar */}
                <div className="col-auto">
                  <div className="user-avatar">
                    <i className="fas fa-user" />
                  </div>
                </div>

                {/* Username */}
                <div className="col-auto">
                  <span className="mr-3">
                    Welcome <strong>{state.user?.username}</strong>
                  </span>
                </div>

                {/* Logout */}
                <div className="col-auto">
                  <button onClick={handleLogout} className="btn btn-danger">
                    Logout
                  </button>
                </div>
              </div>
            </div>

            {/* Content Area */}
            <div className="content-area">
              <div className="content-card">
                <Outlet />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
