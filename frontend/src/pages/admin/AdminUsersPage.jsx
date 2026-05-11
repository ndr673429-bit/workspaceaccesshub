import { useEffect, useState } from "react";
import api from "../../api/axiosInstance";
import "../../styles/table.css";

function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({fullName: "",email: "",password: "",role: "USER",});
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    const response = await api.get("/api/admin/users");
    setUsers(response.data);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (editingId) {
      await api.put(`/api/admin/users/${editingId}`, {
        fullName: form.fullName,
        email: form.email,
        role: form.role,
      });
    } else {
      await api.post("/api/admin/users", form);
    }
    setForm({fullName: "", email: "", password: "", role: "USER", });
    setEditingId(null);
    loadUsers();
  }

  function handleEdit(user) {
    setEditingId(user.id);
    setForm({fullName: user.fullName,email: user.email,password: "",role: user.role,});
  }

  async function handleDelete(id) {
    await api.delete(`/api/admin/users/${id}`);
    loadUsers();
  }

  return (
    <div>
      <h1>Users</h1>
      <form className="form-card" onSubmit={handleSubmit}>
        <input
          placeholder="Full name"
          value={form.fullName}
          onChange={(e) =>
            setForm({ ...form, fullName: e.target.value })
          }
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />
        {!editingId && (
          <input
            placeholder="Password"
            type="password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />
        )}
        <select
          value={form.role}
          onChange={(e) =>
            setForm({ ...form, role: e.target.value })
          }
        >
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
        </select>
        <button>
          {editingId ? "Update User" : "Add User"}
        </button>
      </form>
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Full Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.fullName}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>
                <button onClick={() => handleEdit(user)}>
                  Edit
                </button>
                <button
                  className="danger-button"
                  onClick={() => handleDelete(user.id)}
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
export default AdminUsersPage;