import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function UploadMusica() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [audio, setAudio] = useState(null);
  const [cover, setCover] = useState(null);
  const [coverPreview, setCoverPreview] = useState(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState("");

  const MAX_AUDIO_SIZE = 20 * 1024 * 1024; // 20MB
  const MAX_IMAGE_SIZE = 5 * 1024 * 1024;  // 5MB

  const handleCoverChange = (file) => {
    if (!file) return;

    if (file.size > MAX_IMAGE_SIZE) {
      showToast("A imagem excede 5MB.");
      return;
    }

    setCover(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !price || !audio || !cover) {
      showToast("Preencha todos os campos obrigatórios.");
      return;
    }

    if (audio.size > MAX_AUDIO_SIZE) {
      showToast("O ficheiro de música excede 20MB.");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("price", price);
    formData.append("audio", audio);
    formData.append("cover", cover);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "http://localhost:8000/api/upload/");

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        const percent = Math.round((event.loaded * 100) / event.total);
        setProgress(percent);
      }
    };

    xhr.onload = () => {
      setLoading(false);
      if (xhr.status === 200 || xhr.status === 201) {
        showToast("Música enviada com sucesso!");
        setTimeout(() => navigate("/dashboard/musics"), 1500);
      } else {
        showToast("Erro no servidor. Verifique o backend.");
      }
    };

    xhr.onerror = () => {
      setLoading(false);
      showToast("Erro de conexão com o servidor.");
    };

    xhr.send(formData);
  };

  return (
    <div style={{ maxWidth: 800, margin: "0 auto" }}>
      <h1 style={{ fontSize: 34, marginBottom: 8 }}>
        Upload de Música
      </h1>

      <p style={{ opacity: 0.6, marginBottom: 35 }}>
        Preencha os dados abaixo para publicar a sua música na ArtPay
      </p>

      <form onSubmit={handleSubmit} style={formStyle}>
        <Input label="Título da Música *" value={title} setValue={setTitle} placeholder="Ex: Meu Som" />

        <Input label="Preço (AOA) *" type="number" value={price} setValue={setPrice} placeholder="Ex: 500" />

        <div>
          <label style={labelStyle}>Ficheiro de Música (.mp3, .wav, .flac) *</label>
          <input type="file" accept=".mp3,.wav,.flac"
            onChange={(e) => setAudio(e.target.files[0])}
            style={fileStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>Capa da Música *</label>
          <input type="file" accept="image/*"
            onChange={(e) => handleCoverChange(e.target.files[0])}
            style={fileStyle}
          />
          {coverPreview && (
            <img
              src={coverPreview}
              alt="Preview"
              style={{ marginTop: 15, width: 150, borderRadius: 10 }}
            />
          )}
        </div>

        {loading && (
          <div style={progressContainer}>
            <div style={{ ...progressBar, width: `${progress}%` }} />
          </div>
        )}

        <button type="submit" disabled={loading} style={buttonStyle}>
          {loading ? "Enviando..." : "Enviar Música"}
        </button>
      </form>

      {toast && (
        <div style={toastStyle}>
          {toast}
        </div>
      )}
    </div>
  );
}

const Input = ({ label, value, setValue, placeholder, type = "text" }) => (
  <div>
    <label style={labelStyle}>{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder={placeholder}
      style={inputStyle}
    />
  </div>
);

const formStyle = {
  background: "#111827",
  padding: 40,
  borderRadius: 16,
  border: "1px solid rgba(255,255,255,0.05)",
  display: "flex",
  flexDirection: "column",
  gap: 25
};

const labelStyle = {
  fontSize: 14,
  marginBottom: 6,
  display: "block"
};

const inputStyle = {
  width: "100%",
  padding: 14,
  borderRadius: 10,
  border: "1px solid rgba(255,255,255,0.08)",
  background: "#0f172a",
  color: "#fff"
};

const fileStyle = {
  marginTop: 6,
  padding: 10,
  borderRadius: 10,
  background: "#0f172a",
  border: "1px solid rgba(255,255,255,0.08)",
  color: "#fff"
};

const buttonStyle = {
  padding: 16,
  borderRadius: 12,
  border: "none",
  background: "linear-gradient(90deg,#00ff99,#00cc88)",
  color: "#042018",
  fontWeight: 600,
  cursor: "pointer"
};

const progressContainer = {
  height: 8,
  background: "#1e293b",
  borderRadius: 6,
  overflow: "hidden"
};

const progressBar = {
  height: "100%",
  background: "#00ff99",
  transition: "0.3s ease"
};

const toastStyle = {
  position: "fixed",
  bottom: 30,
  right: 30,
  background: "#00ff99",
  color: "#042018",
  padding: "14px 20px",
  borderRadius: 10,
  fontWeight: 600
};