import { Link, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, Users, Megaphone, FileText, LogOut } from "lucide-react";
import useAuth from "../context/useAuth";
import "../styles/layout.css";

function AdminLayout(){
  const navigate=useNavigate();
  const {user, logoutUser}=useAuth();

  function handleLogout() {
    logoutUser();
    navigate("/login");
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <h2 className="sidebar-title">WorkspaceHub</h2>
        <nav className="sidebar-nav">
          <Link to="/admin" className="sidebar-link">
            <LayoutDashboard size={18} />
            Dashboard
          </Link>
          <Link to="/admin/users" className="sidebar-link">
            <Users size={18} />
            Users
          </Link>
          <Link to="/admin/announcements" className="sidebar-link">
            <Megaphone size={18} />
            Announcements
          </Link>
          <Link to="/admin/requests" className="sidebar-link">
            <FileText size={18} />
            Requests
          </Link>
        </nav>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <div>
            <h3>Admin Panel</h3>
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

export default AdminLayout;