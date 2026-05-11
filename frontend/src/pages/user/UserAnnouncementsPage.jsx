import { useEffect, useState } from "react";
import api from "../../api/axiosInstance";
import "../../styles/table.css";

function UserAnnouncementsPage() {
  const [announcements, setAnnouncements]=useState([]);

  useEffect(() => {
    async function fetchAnnouncements() {
      const response =
        await api.get("/api/announcements");
      setAnnouncements(response.data);
    }
    fetchAnnouncements();
  }, []);

  return (
    <div>
      <h1>Announcements</h1>
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Content</th>
            <th>Created At</th>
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
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserAnnouncementsPage;