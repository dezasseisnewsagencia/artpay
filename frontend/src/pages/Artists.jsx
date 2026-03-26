export default function Artists() {
  const data = [
    { id: 1, nome: 'Paulson', genero: 'Rap', faixas: 45, ganhos: '3.400 Kz' },
    { id: 2, nome: 'Tsunami', genero: 'Hip-Hop', faixas: 37, ganhos: '2.100 Kz' },
    { id: 3, nome: 'Eva RapDiva', genero: 'Rap', faixas: 21, ganhos: '1.980 Kz' },
  ];

  return (
    <div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:18}}>
        <h2>Artistas</h2>
        <button style={{background:'var(--accent)',border:'none',padding:'10px 14px',borderRadius:8,color:'#042018'}}>Novo Artista</button>
      </div>

      <div className="table">
        <table>
          <thead>
            <tr>
              <th>Artista</th>
              <th>Género</th>
              <th>Faixas</th>
              <th>Ganhos</th>
            </tr>
          </thead>
          <tbody>
            {data.map(a=>(
              <tr key={a.id}>
                <td>{a.nome}</td>
                <td>{a.genero}</td>
                <td>{a.faixas}</td>
                <td>{a.ganhos}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
