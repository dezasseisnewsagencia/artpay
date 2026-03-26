export default function MusicCard({ music }) {
  return (
    <div className="bg-gray-900 text-white p-4 rounded-lg shadow">
      <img src={music.cover_url} alt={music.title} className="rounded mb-3" />

      <h2 className="text-lg font-semibold">{music.title}</h2>
      <p>Preço: {music.price} Kz</p>
      <p>Vendas: {music.sales}</p>
      <p>Receita: {music.total_earned} Kz</p>

      <div className="flex gap-2 mt-3">
        <button className="bg-blue-600 px-3 py-1 rounded">Editar</button>
        <button className="bg-red-600 px-3 py-1 rounded">Excluir</button>
      </div>
    </div>
  );
}