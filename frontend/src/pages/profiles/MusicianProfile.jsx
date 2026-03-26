export default function MusicianProfile() {
  return (
    <div>
      <h2 style={{ marginTop: 0 }}>Perfil do Músico</h2>
      <p style={{ color: 'var(--muted)' }}>
        Gerencie suas músicas, estatísticas, seguidores e compras realizadas.
      </p>

      {/* Player */}
      <div className="card" style={{ marginTop: 20 }}>
        <h3>Player</h3>
        <audio controls style={{ width: '100%', marginTop: 10 }} />
      </div>

      {/* Estatísticas */}
      <div className="cards" style={{ marginTop: 22 }}>
        <div className="card">
          <h4>Músicas Vendidas</h4>
          <div className="value">0</div>
        </div>

        <div className="card">
          <h4>Seguidores</h4>
          <div className="value">0</div>
        </div>

        <div className="card">
          <h4>Receita Total</h4>
          <div className="value">0 Akzs</div>
        </div>
      </div>

      {/* Músicas adicionadas */}
      <div className="card" style={{ marginTop: 22 }}>
        <h3>Minhas Músicas</h3>
        <p style={{ color: 'var(--muted)' }}>
          Lista das faixas que adicionaste à plataforma.
        </p>
      </div>

      {/* Playlists compradas */}
      <div className="card" style={{ marginTop: 22 }}>
        <h3>Playlists compradas</h3>
        <p style={{ color: 'var(--muted)' }}>
          Músicas adquiridas de outros artistas, produtores e beatmakers.
        </p>
      </div>

      {/* Upload de música */}
      <div className="card" style={{ marginTop: 22 }}>
        <h3>Enviar nova música</h3>
        <form style={{ marginTop: 10 }}>
          <label>Nome da faixa</label>
          <input type="text" className="input" />

          <label>Ficheiro de áudio</label>
          <input type="file" className="input" />

          <button className="btn" style={{ marginTop: 10 }}>
            Enviar
          </button>
        </form>
      </div>

      {/* Upload de projetos produzidos */}
      <div className="card" style={{ marginTop: 22 }}>
        <h3>Enviar Projeto Produzido</h3>
        <form style={{ marginTop: 10 }}>
          <label>Nome do Projeto</label>
          <input type="text" className="input" />

          <label>Estilo Musical</label>
          <input type="text" className="input" />

          <label>Ficheiro do Projeto</label>
          <input type="file" className="input" />

          <button className="btn" style={{ marginTop: 10 }}>
            Enviar Projeto
          </button>
        </form>
      </div>
    </div>
  );
}
