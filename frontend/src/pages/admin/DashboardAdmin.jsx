// src/pages/admin/DashboardAdmin.jsx
import React from "react";
import "../../App.css"; // caminho ajustado para o CSS
import { Link } from "react-router-dom";

export default function DashboardAdmin() {
  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Arial, sans-serif" }}>
      {/* Menu lateral */}
      <nav
        style={{
          width: 260,
          background: "#1e1e1e",
          color: "#fff",
          display: "flex",
          flexDirection: "column",
          padding: "2rem 1rem",
        }}
      >
        <h2 style={{ marginBottom: "2rem" }}>Admin Panel</h2>
        <Link to="/dashboard" style={{ color: "#fff", marginBottom: 16 }}>Dashboard Geral</Link>
        <Link to="/artist" style={{ color: "#fff", marginBottom: 16 }}>Artistas</Link>
        <Link to="/listener" style={{ color: "#fff", marginBottom: 16 }}>Ouvintes</Link>
        <Link to="/producer" style={{ color: "#fff", marginBottom: 16 }}>Produtores</Link>
        <Link to="/beatmaker" style={{ color: "#fff", marginBottom: 16 }}>Beatmakers</Link>
        <Link to="/manage-music" style={{ color: "#fff", marginBottom: 16 }}>Gerenciar Músicas</Link>
        <Link to="/manage-beats" style={{ color: "#fff", marginBottom: 16 }}>Gerenciar Beats</Link>
        <Link to="/manage-playlists" style={{ color: "#fff", marginBottom: 16 }}>Gerenciar Playlists</Link>
      </nav>

      {/* Área principal */}
      <main style={{ flex: 1, background: "#121212", color: "#fff", padding: "2rem" }}>
        <h1 style={{ marginTop: 0 }}>Dashboard Admin</h1>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "2rem" }}>
          <div className="card" style={{ background: "#1f1f1f", flex: "1 1 200px" }}>
            <h3>Total de Usuários</h3>
            <p>Artistas, Ouvintes, Produtores e Beatmakers cadastrados.</p>
          </div>

          <div className="card" style={{ background: "#1f1f1f", flex: "1 1 200px" }}>
            <h3>Vendas Totais</h3>
            <p>Relatório de músicas vendidas e downloads.</p>
          </div>

          <div className="card" style={{ background: "#1f1f1f", flex: "1 1 200px" }}>
            <h3>Músicas Mais Populares</h3>
            <p>Ranking das músicas mais ouvidas na plataforma.</p>
          </div>

          <div className="card" style={{ background: "#1f1f1f", flex: "1 1 200px" }}>
            <h3>Beats Mais Vendidos</h3>
            <p>Informações de vendas de beats e licenças adquiridas.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
