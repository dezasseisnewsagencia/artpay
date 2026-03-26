import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="page-title">Perfil</h1>
      <p className="page-subtitle">
        Informações da sua conta.
      </p>

      <div className="card">
        <p><strong>Nome:</strong> {user?.name}</p>
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Tipo:</strong> {user?.role}</p>
      </div>
    </div>
  );
}