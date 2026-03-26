export default function MusicRow({ item, index }) {
  const music = item.music;

  return (
    <tr>
      <td>{index + 1}</td>

      <td>
        <strong>{music.title}</strong>
      </td>

      <td>{music.artist.name}</td>

      <td>{item.amount} USD</td>

      <td>
        <a
          href={music.fileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
        >
          Ouvir
        </a>
      </td>
    </tr>
  );
}
