import { useNavigate } from "react-router-dom";
import { useState, type FormEvent } from "react";
import { useAuth } from "../../../context/auth/useAuth";

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const { dispatch } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `http://localhost:3001/users?username=${username}&password=${password}`,
      );

      const data = await response.json();

      if (data.length > 0) {
        const user = data[0];

        dispatch({
          type: "LOGIN",
          payload: user,
        });

        if (user.role !== "admin") {
          alert("Access denied");
          return;
        }

        if (user.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/");
        }
      } else {
        alert("Invalid username or password");
      }
    } catch (error) {
      console.error(error);
      alert("Login failed");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: 400 }}>
      <h2 className="text-center mb-4">Admin Login</h2>

      <form onSubmit={handleLogin}>
        <div className="mb-3">
          <label className="form-label">Username</label>
          <input
            className="form-control"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="btn btn-primary w-100">Login</button>
      </form>
    </div>
  );
}
