import { useEffect, useState } from "react";

export default function Library() {
  const [library, setLibrary] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/library/")
      .then(res => res.json())
      .then(data => setLibrary(data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Minha Biblioteca</h1>

      <div className="grid grid-cols-3 gap-4">
        {library.map(item => (
          <div key={item.id} className="bg-gray-900 text-white p-4 rounded">
            <img src={item.cover_url} className="mb-3 rounded" />
            <h2 className="font-semibold">{item.title}</h2>
            <p>{item.artist}</p>

            <div className="flex gap-2 mt-3">
              <button className="bg-blue-600 px-3 py-1 rounded">
                Download
              </button>
              <button className="bg-purple-600 px-3 py-1 rounded">
                Reproduzir
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}