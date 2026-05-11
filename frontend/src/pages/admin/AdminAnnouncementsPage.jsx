import { useEffect, useState } from "react";
import api from "../../api/axiosInstance";
import "../../styles/table.css";

function AdminAnnouncementsPage() {
  const [announcements, setAnnouncements] = useState([]);
  const [form, setForm] = useState({title: "",content: "",});

  useEffect(() => {
    loadAnnouncements();
  }, []);

  async function loadAnnouncements() {
    const response = await api.get("/api/announcements");
    setAnnouncements(response.data);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await api.post("/api/admin/announcements", form);
    setForm({title: "",content: "",});
    loadAnnouncements();
  }

  async function handleDelete(id) {
    await api.delete(`/api/admin/announcements/${id}`);
    loadAnnouncements();
  }

  return (
    <div>
      <h1>Announcements</h1>
      <form className="form-card" onSubmit={handleSubmit}>
        <input
          placeholder="Announcement title"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />
        <input
          placeholder="Announcement content"
          value={form.content}
          onChange={(e) =>
            setForm({ ...form, content: e.target.value })
          }
        />
        <button>Add Announcement</button>
      </form>
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Content</th>
            <th>Created At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {announcements.map((announcement) => (
            <tr key={announcement.id}>
              <td>{announcement.id}</td>
              <td>{announcement.title}</td>
              <td>{announcement.content}</td>
              <td>
                {new Date(announcement.createdAt).toLocaleString()}
              </td>
              <td>
                <button
                  className="danger-button"
                  onClick={() => handleDelete(announcement.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default AdminAnnouncementsPage;