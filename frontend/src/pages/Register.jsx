import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Register() {
  const navigate = useNavigate();

  const [role, setRole] = useState("LISTENER");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      await api.post("/auth/register", {
        name,
        email,
        password,
        role, // 🔥 backend espera "role"
      });

      navigate("/login");
    } catch (err) {
      setError("Erro ao criar conta");
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <h2>Criar Conta</h2>

        <form onSubmit={handleSubmit}>
          <label>Tipo de Conta</label>
          <select
            className="input"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="LISTENER">Ouvinte</option>
            <option value="MUSICIAN">Músico</option>
            <option value="BEATMAKER">Beatmaker</option>
            <option value="PRODUCER">Produtor Musical</option>
          </select>

          <label>Nome completo</label>
          <input
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email</label>
          <input
            className="input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Palavra-passe</label>
          <input
            className="input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p style={{ color: "red" }}>{error}</p>}

          <button className="btn-primary" type="submit">
            Criar conta
          </button>
        </form>

        <p style={{ marginTop: 16 }}>
          Já tens conta? <Link to="/login">Entrar</Link>
        </p>
      </div>
    </div>
  );
}
