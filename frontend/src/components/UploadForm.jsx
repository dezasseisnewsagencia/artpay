import { useState } from "react";
import api from "../services/api";

const AUDIO_TYPES = ["audio/mpeg", "audio/wav", "audio/flac"];

export default function UploadForm() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [audioFile, setAudioFile] = useState(null);
  const [coverFile, setCoverFile] = useState(null);
  const [coverPreview, setCoverPreview] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function validateAudio(file) {
    if (!AUDIO_TYPES.includes(file.type)) {
      return "Formato inválido. Use .mp3, .wav ou .flac";
    }
    return null;
  }

  function validateCover(file) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.src = URL.createObjectURL(file);

      img.onload = () => {
        if (img.width === 3000 && img.height === 3000) {
          resolve();
        } else {
          reject("A capa deve ter exatamente 3000 x 3000 px");
        }
      };
    });
  }

  async function handleCoverChange(file) {
    try {
      await validateCover(file);
      setCoverFile(file);
      setCoverPreview(URL.createObjectURL(file));
      setError("");
    } catch (err) {
      setCoverFile(null);
      setCoverPreview(null);
      setError(err);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!title || !price || !audioFile || !coverFile) {
      setError("Preencha todos os campos.");
      return;
    }

    const audioError = validateAudio(audioFile);
    if (audioError) {
      setError(audioError);
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("price", price);
    formData.append("audio", audioFile);
    formData.append("cover", coverFile);

    try {
      setLoading(true);
      await api.post("/musics", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Upload realizado com sucesso!");
      setTitle("");
      setPrice("");
      setAudioFile(null);
      setCoverFile(null);
      setCoverPreview(null);
    } catch {
      setError("Erro ao enviar música.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card" style={{ maxWidth: 520 }}>
      {error && <p style={{ color: "#f87171" }}>{error}</p>}

      <label>Título</label>
      <input
        className="input"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <label>Preço</label>
      <input
        className="input"
        type="number"
        min="0"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <label>Ficheiro de áudio</label>
      <input
        type="file"
        accept=".mp3,.wav,.flac"
        onChange={(e) => setAudioFile(e.target.files[0])}
      />

      <label>Capa (3000 × 3000)</label>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => handleCoverChange(e.target.files[0])}
      />

      {coverPreview && (
        <img
          src={coverPreview}
          alt="Preview"
          style={{
            marginTop: 12,
            width: 180,
            height: 180,
            borderRadius: 12,
            objectFit: "cover",
          }}
        />
      )}

      <button
        className="btn-primary"
        type="submit"
        disabled={loading}
        style={{ marginTop: 16 }}
      >
        {loading ? "A enviar..." : "Publicar"}
      </button>
    </form>
  );
}
