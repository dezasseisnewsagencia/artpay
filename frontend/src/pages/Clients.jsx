export default function Clients() {
  const clients = [
    { id: 1, name: "Carlos André", email: "carlos@gmail.com", total: "12 compras" },
    { id: 2, name: "Lúcia Manuel", email: "lumanuel@gmail.com", total: "8 compras" },
    { id: 3, name: "Samuel L.", email: "samuel@gmail.com", total: "25 compras" },
  ];

  return (
    <div className="p-8 text-white">
      <h1 className="text-3xl font-bold mb-6">Clientes</h1>

      <div className="bg-white/10 p-6 rounded-xl backdrop-blur-lg">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/20">
              <th className="py-3">Nome</th>
              <th>Email</th>
              <th>Total de Compras</th>
            </tr>
          </thead>

          <tbody>
            {clients.map((c) => (
              <tr key={c.id} className="border-b border-white/10">
                <td className="py-3">{c.name}</td>
                <td>{c.email}</td>
                <td>{c.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
