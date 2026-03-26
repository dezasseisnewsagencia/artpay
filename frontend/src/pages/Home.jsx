export default function Home() {
  return (
    <div style={{
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "#f0f2f5"
    }}>
      <h1 style={{ fontSize: "3rem", marginBottom: "10px" }}>
        Bem-vindo ao ArtPay
      </h1>

      <p style={{ fontSize: "1.2rem", marginBottom: "30px" }}>
        A plataforma onde a música finalmente tem valor
      </p>

      <a 
        href="/login"
        style={{
          padding: "12px 25px",
          background: "#111827",
          color: "#fff",
          borderRadius: "6px",
          textDecoration: "none"
        }}
      >
        Entrar no Sistema
      </a>
    </div>
  );
}
