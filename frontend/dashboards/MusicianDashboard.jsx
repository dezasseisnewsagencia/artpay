import { useEffect, useState } from "react";
import api from "../../services/api";

export default function MusicianDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/stats/musician")
      .then(res => setStats(res.data))
      .catch(() => setStats(null));
  }, []);

  if (!stats) return <div>Carregando estatísticas...</div>;

  return (
    <div>
      <h1 className="page-title">Painel do Músico</h1>

      <div className="stats-grid">
        <StatCard title="Músicas Publicadas" value={stats.total_songs} />
        <StatCard title="Vendas Totais" value={stats.total_sales} />
        <StatCard title="Receita Total" value={`${stats.total_revenue} Kz`} />
      </div>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <h2>{value}</h2>
    </div>
  );
}