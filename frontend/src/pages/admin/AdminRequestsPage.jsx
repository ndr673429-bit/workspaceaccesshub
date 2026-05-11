import { useEffect, useState } from "react";
import api from "../../api/axiosInstance";
import "../../styles/table.css";

function AdminRequestsPage() {
  const [requests, setRequests] = useState([]);
  async function loadRequests() {
    const response =await api.get("/api/admin/requests");
    setRequests(response.data);
  }
    useEffect(() => {
    async function fetchRequests() {
        await loadRequests();
    }
    fetchRequests();
    }, []);

  async function updateStatus(id, status) {
    await api.patch(`/api/admin/requests/${id}/status`, {
    status: status,
  });
    loadRequests();
  }

  return (
    <div>
      <h1>Requests</h1>
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Content</th>
            <th>User</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {requests.map((request) => (
            <tr key={request.id}>
              <td>{request.id}</td>
              <td>{request.content}</td>
              <td>{request.userFullName}</td>
              <td>{request.status}</td>
              <td>
                {request.status === "PENDING" && (
                  <>
                    <button onClick={() => updateStatus(request.id, "ACCEPTED")}>
                      Accept
                    </button>
                    <button
                      className="danger-button"
                      onClick={() => updateStatus(request.id, "REJECTED")}
                    >
                      Reject
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default AdminRequestsPage;