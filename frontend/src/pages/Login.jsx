import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      login(res.data.access_token);
      navigate("/dashboard");
    } catch {
      setError("Credenciais inválidas");
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <h2>Entrar</h2>

        <form onSubmit={handleSubmit}>
          <input
            className="input"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            className="input"
            type="password"
            placeholder="Palavra-passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p style={{ color: "red" }}>{error}</p>}

          <button className="btn-primary">Entrar</button>
        </form>

        <p>
          Não tens conta? <Link to="/register">Criar conta</Link>
        </p>
      </div>
    </div>
  );
}
