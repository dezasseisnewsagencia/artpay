import { Link } from "react-router-dom";

export default function ListenerProfile() {
  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Segoe UI', sans-serif" }}>
      {/* Menu lateral */}
      <aside
        style={{
          width: "260px",
          background: "#121212",
          color: "#fff",
          padding: "30px 20px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <h1 className="logo" style={{ color: "#1DB954", marginBottom: "40px" }}>MusicHub</h1>
        <nav>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li style={{ marginBottom: "20px" }}>
              <Link to="/dashboard" style={{ color: "#fff", textDecoration: "none", fontWeight: "bold" }}>
                Dashboard
              </Link>
            </li>
            <li style={{ marginBottom: "20px" }}>
              <Link to="/artist" style={{ color: "#fff", textDecoration: "none" }}>
                Artistas
              </Link>
            </li>
            <li style={{ marginBottom: "20px" }}>
              <Link to="/listener" style={{ color: "#1DB954", textDecoration: "none", fontWeight: "bold" }}>
                Perfil Ouvinte
              </Link>
            </li>
            <li style={{ marginBottom: "20px" }}>
              <Link to="/producer" style={{ color: "#fff", textDecoration: "none" }}>
                Produtores
              </Link>
            </li>
            <li style={{ marginBottom: "20px" }}>
              <Link to="/beatmaker" style={{ color: "#fff", textDecoration: "none" }}>
                Beatmakers
              </Link>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Conteúdo principal */}
      <main style={{ flex: 1, padding: "30px", color: "#fff" }}>
        <h2 style={{ marginTop: 0 }}>Perfil do Ouvinte</h2>

        <div className="cards" style={{ display: "flex", gap: "20px", marginTop: "18px", flexWrap: "wrap" }}>
          <div className="card" style={{ background: "#282828", borderRadius: "12px", flex: "1 1 250px" }}>
            <h4>Músicas Compradas</h4>
            <p style={{ color: "#b3b3b3" }}>Lista das músicas adquiridas na plataforma.</p>
          </div>

          <div className="card" style={{ background: "#282828", borderRadius: "12px", flex: "1 1 250px" }}>
            <h4>Músicas Curtidas</h4>
            <p style={{ color: "#b3b3b3" }}>Todas as músicas que você marcou como favoritas.</p>
          </div>

          <div className="card" style={{ background: "#282828", borderRadius: "12px", flex: "1 1 250px" }}>
            <h4>Histórico de Escutas</h4>
            <p style={{ color: "#b3b3b3" }}>Músicas escutadas recentemente.</p>
          </div>
        </div>

        <div className="card" style={{ marginTop: "24px", background: "#282828", borderRadius: "12px" }}>
          <h3>Playlists Criadas</h3>
          <p style={{ color: "#b3b3b3" }}>Aqui aparecerão as playlists pessoais do usuário.</p>
        </div>
      </main>
    </div>
  );
}
