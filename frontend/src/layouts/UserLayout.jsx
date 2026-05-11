import { Link, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, Megaphone, FileText, LogOut } from "lucide-react";
import useAuth from "../context/useAuth";
import "../styles/layout.css";

function UserLayout() {
  const navigate = useNavigate();
  const {user, logoutUser} = useAuth();

  function handleLogout() {
    logoutUser();
    navigate("/login");
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <h2 className="sidebar-title">WorkspaceHub</h2>
        <nav className="sidebar-nav">
          <Link to="/user" className="sidebar-link">
            <LayoutDashboard size={18} />
            Dashboard
          </Link>
          <Link to="/user/announcements" className="sidebar-link">
            <Megaphone size={18} />
            Announcements
          </Link>
          <Link to="/user/requests" className="sidebar-link">
            <FileText size={18} />
            My Requests
          </Link>
        </nav>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <div>
            <h3>User Panel</h3>
            <p>Welcome, {user?.fullName}</p>
          </div>
          <button className="logout-button" onClick={handleLogout}>
            <LogOut size={18} />
            Logout
          </button>
        </header>
        <section className="content-area">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
export default UserLayout;