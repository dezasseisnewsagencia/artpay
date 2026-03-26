import { useEffect, useState } from "react";
import api from "../services/api";

export default function ArtistDashboard() {

  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  async function fetchStats() {
    try {
      const res = await api.get("/artist/dashboard");
      setStats(res.data);
    } catch (err) {
      console.error("Erro ao carregar dashboard", err);
    }
  }

  if (!stats) {
    return <p>Carregando dashboard...</p>;
  }

  return (
    <div className="dashboard">

      <h2>Dashboard do Artista</h2>

      <div className="stats-grid">

        <div className="card">
          <h3>Músicas</h3>
          <p>{stats.totalMusics}</p>
        </div>

        <div className="card">
          <h3>Vendas</h3>
          <p>{stats.totalSales}</p>
        </div>

        <div className="card">
          <h3>Streams</h3>
          <p>{stats.totalStreams}</p>
        </div>

        <div className="card">
          <h3>Receita</h3>
          <p>{stats.revenue} AOA</p>
        </div>

      </div>

      <h3>Últimas Vendas</h3>

      <table className="sales-table">
        <thead>
          <tr>
            <th>Música</th>
            <th>Comprador</th>
            <th>Data</th>
          </tr>
        </thead>

        <tbody>
          {stats.recentSales.map((sale) => (
            <tr key={sale.id}>
              <td>{sale.music.title}</td>
              <td>{sale.user.name}</td>
              <td>{new Date(sale.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}