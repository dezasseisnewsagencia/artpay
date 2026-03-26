export default function ArtistCard({ name, style, songs }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <span>Estilo: {style}</span><br />
      <span>Músicas publicadas: {songs}</span>
    </div>
  );
}
