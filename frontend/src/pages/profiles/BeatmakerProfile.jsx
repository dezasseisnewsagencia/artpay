import { Link } from "react-router-dom";

export default function BeatmakerProfile() {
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
              <Link to="/beatmaker" style={{ color: "#1DB954", textDecoration: "none", fontWeight: "bold" }}>
                Perfil Beatmaker
              </Link>
            </li>
            <li style={{ marginBottom: "20px" }}>
              <Link to="/artist" style={{ color: "#fff", textDecoration: "none" }}>
                Artistas
              </Link>
            </li>
            <li style={{ marginBottom: "20px" }}>
              <Link to="/listener" style={{ color: "#fff", textDecoration: "none" }}>
                Ouvintes
              </Link>
            </li>
            <li style={{ marginBottom: "20px" }}>
              <Link to="/producer" style={{ color: "#fff", textDecoration: "none" }}>
                Produtores
              </Link>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Conteúdo principal */}
      <main style={{ flex: 1, padding: "30px", color: "#fff" }}>
        <h2 style={{ marginTop: 0 }}>Perfil do Beatmaker</h2>

        <div className="cards" style={{ display: "flex", gap: "20px", marginTop: "18px", flexWrap: "wrap" }}>
          <div className="card" style={{ background: "#282828", borderRadius: "12px", flex: "1 1 250px" }}>
            <h4>Beats Publicados</h4>
            <p style={{ color: "#b3b3b3" }}>Todos os beats que você disponibilizou na plataforma.</p>
          </div>

          <div className="card" style={{ background: "#282828", borderRadius: "12px", flex: "1 1 250px" }}>
            <h4>Estatísticas de Downloads</h4>
            <p style={{ color: "#b3b3b3" }}>Veja quantos usuários baixaram seus beats.</p>
          </div>

          <div className="card" style={{ background: "#282828", borderRadius: "12px", flex: "1 1 250px" }}>
            <h4>Colaborações</h4>
            <p style={{ color: "#b3b3b3" }}>Trabalhos em conjunto com outros produtores e músicos.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
