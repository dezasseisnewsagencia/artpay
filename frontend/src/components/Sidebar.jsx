import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { menuByRole } from "../config/menuByRole";
import { Library } from "lucide-react";

export default function Sidebar() {
  const { user, logout } = useAuth();

  if (!user) return null;

  const menu = menuByRole[user.role] || [];

  return (
    <aside className="sidebar">
      {/* LOGO */}
      <div className="brand">
        <span>🎧</span>
        <strong>ArtPay</strong>
      </div>

      {/* MENU DINÂMICO POR ROLE */}
      <nav className="nav-section">
        {menu.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}

        {/* BIBLIOTECA — visível para todos os utilizadores logados */}
        <NavLink
          to="/library"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <Library size={18} />
          <span>Biblioteca</span>
        </NavLink>
      </nav>

      {/* FOOTER */}
      <div className="sidebar-footer">
        <div className="user-info">
          <strong>{user.name}</strong>
          <span className="muted">{user.role}</span>
        </div>

        <button className="logout-btn" onClick={logout}>
          Terminar sessão
        </button>
      </div>
    </aside>
  );
}
