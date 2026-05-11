import { useEffect, useState } from "react";
import api from "../../api/axiosInstance";
import "../../styles/dashboard.css";

function AdminDashboard() {
  const [userCount, setUserCount] = useState(0);
  const [pendingRequests, setPendingRequests] = useState(0);

  async function fetchDashboardData() {
    try {
      const usersResponse = await api.get("/api/admin/users");
      const requestsResponse = await api.get("/api/admin/requests");
      const normalUsers = usersResponse.data.filter(
        (user) => user.role === "USER"
      );
      const pending = requestsResponse.data.filter(
        (request) => request.status === "PENDING"
      );
      setUserCount(normalUsers.length);
      setPendingRequests(pending.length);
    } catch (error) {
      console.log(error);
    }
  }
    useEffect(() => {
    async function loadDashboardData() {
        await fetchDashboardData();
    }
    loadDashboardData();
    }, []);
    
  return (
    <div>
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>
          Overview of your system
        </p>
      </div>
      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Users</h3>
          <h1>{userCount}</h1>
        </div>
        <div className="dashboard-card">
          <h3>Pending Requests</h3>
          <h1>{pendingRequests}</h1>
        </div>
      </div>
    </div>
  );
}
export default AdminDashboard;