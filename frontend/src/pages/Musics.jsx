import { useEffect, useState } from "react";
import MusicCard from "../components/MusicCard";

export default function Musics() {
  const [musics, setMusics] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/musics/")
      .then(res => res.json())
      .then(data => setMusics(data));
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Minhas Músicas</h1>
        <button className="bg-purple-600 text-white px-4 py-2 rounded">
          + Nova Música
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {musics.map(music => (
          <MusicCard key={music.id} music={music} />
        ))}
      </div>
    </div>
  );
}