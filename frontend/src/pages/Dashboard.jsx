import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import MusicPlayer from "../components/player/MusicPlayer";

import {
  FiHome,
  FiMusic,
  FiUpload,
  FiCreditCard,
  FiBook,
  FiUsers,
  FiSettings,
  FiSearch,
  FiLogOut,
  FiHeart,
  FiUser,
  FiBarChart2
} from "react-icons/fi";

export default function Dashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const [search, setSearch] = useState("");

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  /* ================= BASE MENU ================= */

  const baseMenu = [
    { label: "Dashboard", to: "/dashboard", icon: <FiHome /> }
  ];

  /* ================= MUSICIAN ================= */

  const musicianMenu = [
    { label: "Minhas Músicas", to: "/dashboard/musics", icon: <FiMusic /> },
    { label: "Upload Música", to: "/dashboard/upload", icon: <FiUpload /> },
    { label: "Biblioteca", to: "/dashboard/library", icon: <FiBook /> },
    { label: "Carteira", to: "/dashboard/wallet", icon: <FiCreditCard /> }
  ];

  /* ================= BEATMAKER ================= */

  const beatmakerMenu = [
    { label: "Meus Beats", to: "/dashboard/beats", icon: <FiMusic /> },
    { label: "Upload Beat", to: "/dashboard/upload-beat", icon: <FiUpload /> },
    { label: "Licenças", to: "/dashboard/licenses", icon: <FiSettings /> },
    { label: "Carteira", to: "/dashboard/wallet", icon: <FiCreditCard /> }
  ];

  /* ================= PRODUCER ================= */

  const producerMenu = [
    { label: "Artistas", to: "/dashboard/artists", icon: <FiUsers /> },
    { label: "Distribuição", to: "/dashboard/distribution", icon: <FiUpload /> },
    { label: "Relatórios", to: "/dashboard/reports", icon: <FiBarChart2 /> },
    { label: "Carteira", to: "/dashboard/wallet", icon: <FiCreditCard /> }
  ];

  /* ================= LISTENER ================= */

  const listenerMenu = [
    { label: "Explorar", to: "/dashboard/explore", icon: <FiMusic /> },
    { label: "Biblioteca", to: "/dashboard/library", icon: <FiBook /> },
    { label: "Compras", to: "/dashboard/purchases", icon: <FiCreditCard /> },
    { label: "Favoritos", to: "/dashboard/favorites", icon: <FiHeart /> },
    { label: "Perfil", to: "/dashboard/profile", icon: <FiUser /> }
  ];

  /* ================= ROLE SWITCH ================= */

  let roleMenu = [];

  if (user?.role === "MUSICIAN") roleMenu = musicianMenu;
  if (user?.role === "BEATMAKER") roleMenu = beatmakerMenu;
  if (user?.role === "PRODUCER") roleMenu = producerMenu;
  if (user?.role === "LISTENER") roleMenu = listenerMenu;

  const finalMenu = [...baseMenu, ...roleMenu];

  return (
    <div style={{ display: "flex", height: "100vh", background: "#0f172a", color: "#fff" }}>
      
      {/* SIDEBAR */}

      <aside
        style={{
          width: 260,
          background: "#0b1220",
          padding: 20,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between"
        }}
      >
        <div>
          <h2 style={{ marginBottom: 30 }}>ArtPay</h2>

          {finalMenu.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "10px 14px",
                borderRadius: 8,
                marginBottom: 10,
                textDecoration: "none",
                color: location.pathname === item.to ? "#00ff99" : "#fff",
                background:
                  location.pathname === item.to
                    ? "rgba(0,255,153,0.12)"
                    : "transparent"
              }}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
        </div>

        {/* USER FOOTER */}

        <div>
          <div style={{ fontSize: 14, fontWeight: 600 }}>
            {user?.name || "Utilizador"}
          </div>

          <div style={{ fontSize: 12, opacity: 0.6 }}>
            {user?.role}
          </div>

          <button
            onClick={handleLogout}
            style={{
              marginTop: 15,
              width: "100%",
              padding: 12,
              borderRadius: 10,
              border: "none",
              background: "#1e293b",
              color: "#fff",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8
            }}
          >
            <FiLogOut />
            Terminar sessão
          </button>
        </div>
      </aside>

      {/* MAIN AREA */}

      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        
        {/* HEADER */}

        <header
          style={{
            padding: "18px 28px",
            borderBottom: "1px solid rgba(255,255,255,0.05)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <div style={{ position: "relative" }}>
            <FiSearch
              style={{
                position: "absolute",
                top: "50%",
                left: 12,
                transform: "translateY(-50%)",
                opacity: 0.5
              }}
            />

            <input
              type="text"
              placeholder="Pesquisar..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                padding: "10px 12px 10px 35px",
                borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.08)",
                background: "#0b1220",
                color: "#fff",
                width: 300,
                outline: "none"
              }}
            />
          </div>

          <div style={{ fontSize: 14 }}>
            Bem-vindo, {user?.name}
          </div>
        </header>

        {/* CONTENT */}

        <main
          style={{
            padding: 28,
            overflowY: "auto",
            flex: 1
          }}
        >
          <Outlet context={{ search }} />
        </main>

        {/* PLAYER GLOBAL */}

        <MusicPlayer />

      </div>
    </div>
  );
}