import {Routes, Route, Navigate} from "react-router-dom";
import UserLayout from "../layouts/UserLayout";
import LoginPage from "../pages/LoginPage";
import AdminLayout from "../layouts/AdminLayout";
import useAuth from "../context/useAuth";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminUsersPage from "../pages/admin/AdminUsersPage";
import AdminAnnouncementsPage from "../pages/admin/AdminAnnouncementsPage";
import AdminRequestsPage from "../pages/admin/AdminRequestsPage";
import UserAnnouncementsPage from "../pages/user/UserAnnouncementsPage";
import UserRequestsPage from "../pages/user/UserRequestsPage";
import UserDashboard from "../pages/user/UserDashboard";

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/admin"
        element={
          user?.role === "ADMIN" ? (
            <AdminLayout />
          ) : (
            <Navigate to="/login" />
          )
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<AdminUsersPage />} />
        <Route path="announcements" element={<AdminAnnouncementsPage />} />
        <Route path="requests" element={<AdminRequestsPage />} />
      </Route>

      <Route
        path="/user" element={user?.role === "USER" ? (<UserLayout />)
          :(<Navigate to="/login" />)}
      >
        <Route index element={<UserDashboard />} />
        <Route path="announcements" element={<UserAnnouncementsPage />} />
        <Route path="requests" element={<UserRequestsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}

export default AppRoutes;