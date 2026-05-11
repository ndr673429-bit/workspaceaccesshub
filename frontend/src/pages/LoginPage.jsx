import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import useAuth from "../context/useAuth";
import "../styles/login.css";

function LoginPage() {
  const navigate = useNavigate();
  const { loginUser } = useAuth();
  const [email, setEmail] = useState(
    "admin@workspacehub.com"
  );
  const [password, setPassword] = useState(
    "admin123"
  );
  const [error, setError] = useState("");

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    try {
      const response = await api.post(
        "/api/auth/login",
        {
          email,
          password,
        }
      );
      loginUser(response.data);
      if (response.data.user.role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/user");
      }
    } catch {
      setError("Invalid email or password");
    }
  }

  return (
    <div className="login-page">
      <form
        className="login-card"
        onSubmit={handleLogin}
      >
        <h1 className="login-title">
          WorkspaceHub
        </h1>
        <p className="login-subtitle">
          Login to your account
        </p>
        {error && (
          <div className="login-error">
            {error}
          </div>
        )}
        <div className="login-field">
          <label>Email</label>
          <input
            type="email"
            className="login-input"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />
        </div>
        <div className="login-field">
          <label>Password</label>
          <input
            type="password"
            className="login-input"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />
        </div>
        <button className="login-button">
          Login
        </button>
      </form>
    </div>
  );
}
export default LoginPage;