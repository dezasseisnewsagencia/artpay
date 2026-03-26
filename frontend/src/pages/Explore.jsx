import { useEffect, useState } from "react";
import api from "../services/api";

export default function Explore() {
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    api.get("/marketplace")
      .then(res => setSongs(res.data));
  }, []);

  return (
    <div>
      <h1 className="page-title">Explorar Músicas</h1>

      <div className="grid">
        {songs.map(song => (
          <div key={song.id} className="card">
            <img src={song.cover_url} width="100%" />
            <h3>{song.title}</h3>
            <p>{song.artist_name}</p>
            <p>{song.price} Kz</p>
            <button>Comprar</button>
          </div>
        ))}
      </div>
    </div>
  );
}