import { useEffect, useState } from "react";
import api from "../../api/axiosInstance";
import useAuth from "../../context/useAuth";
import "../../styles/dashboard.css";

function UserDashboard() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    async function fetchRequests() {
      const response = await api.get("/api/user/requests");
      setRequests(response.data);
    }
    fetchRequests();
  }, []);

  const pending = requests.filter((r) => r.status === "PENDING").length;
  const accepted = requests.filter((r) => r.status === "ACCEPTED").length;
  const rejected = requests.filter((r) => r.status === "REJECTED").length;

  return (
    <div>
      <div className="dashboard-header">
        <h1>Welcome, {user?.fullName}</h1>
        <p>Here is a summary of your requests.</p>
      </div>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Requests</h3>
          <h1>{requests.length}</h1>
        </div>

        <div className="dashboard-card">
          <h3>Pending</h3>
          <h1>{pending}</h1>
        </div>

        <div className="dashboard-card">
          <h3>Accepted</h3>
          <h1>{accepted}</h1>
        </div>

        <div className="dashboard-card">
          <h3>Rejected</h3>
          <h1>{rejected}</h1>
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;