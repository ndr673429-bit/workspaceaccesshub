import { useEffect, useState } from "react";
import api from "../../api/axiosInstance";
import "../../styles/table.css";

function UserRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [content, setContent] = useState("");

  useEffect(() => {
    fetchRequests();
  }, []);

  async function fetchRequests() {
    const response=await api.get("/api/user/requests");
    setRequests(response.data);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await api.post("/api/user/requests", {content,});
    setContent("");
    fetchRequests();
  }

  return (
    <div>
      <h1>My Requests</h1>
      <form className="form-card" onSubmit={handleSubmit}>
        <input
          placeholder="Write your request..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button>Send Request</button>
      </form>
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Content</th>
            <th>Status</th>
            <th>Created At</th>
          </tr>
        </thead>
        <tbody>
          {requests.map((request) => (
            <tr key={request.id}>
              <td>{request.id}</td>
              <td>{request.content}</td>
              <td>{request.status}</td>
              <td>{new Date(request.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default UserRequestsPage;