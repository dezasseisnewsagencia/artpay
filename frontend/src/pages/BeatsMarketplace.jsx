import { useEffect, useState, useRef } from "react";
import axios from "axios";

export default function BeatsMarketplace() {

  const [beats, setBeats] = useState([]);
  const [licenses, setLicenses] = useState({});

  const [search, setSearch] = useState("");
  const [bpmFilter, setBpmFilter] = useState("");
  const [sort, setSort] = useState("");

  const audioRef = useRef(null);

  useEffect(() => {
    loadBeats();
  }, []);

  // =========================
  // CARREGAR BEATS
  // =========================

  const loadBeats = async () => {

    try {

      const res = await axios.get(
        "http://localhost:3000/explore"
      );

      const beatsOnly = res.data.filter(
        item => item.type === "BEAT"
      );

      setBeats(beatsOnly);

      beatsOnly.forEach(loadLicenses);

    } catch (err) {
      console.log(err);
    }

  };

  // =========================
  // CARREGAR LICENÇAS
  // =========================

  const loadLicenses = async (beat) => {

    try {

      const res = await axios.get(
        `http://localhost:3000/licenses/${beat.id}`
      );

      setLicenses(prev => ({
        ...prev,
        [beat.id]: res.data
      }));

    } catch (err) {
      console.log(err);
    }

  };

  // =========================
  // PREVIEW
  // =========================

  const playPreview = (url) => {

    if (!url) return;

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    const audio = new Audio(url);

    audioRef.current = audio;

    audio.play();

    setTimeout(() => {
      audio.pause();
      audio.currentTime = 0;
    }, 30000);

  };

  // =========================
  // COMPRAR LICENÇA
  // =========================

  const purchaseLicense = async (licenseId) => {

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Precisa iniciar sessão para comprar.");
      return;
    }

    try {

      await axios.post(
        `http://localhost:3000/licenses/purchase/${licenseId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Licença comprada com sucesso!");

    } catch (err) {

      console.log(err);
      alert("Erro ao comprar licença");

    }

  };

  // =========================
  // FILTRAGEM
  // =========================

  let filteredBeats = beats.filter(beat => {

    const matchSearch =
      beat.title.toLowerCase().includes(search.toLowerCase());

    const matchBpm =
      bpmFilter === "" ||
      beat.bpm === Number(bpmFilter);

    return matchSearch && matchBpm;

  });

  // =========================
  // ORDENAÇÃO
  // =========================

  if (sort === "recent") {

    filteredBeats.sort(
      (a,b) =>
      new Date(b.createdAt) -
      new Date(a.createdAt)
    );

  }

  if (sort === "price_high") {

    filteredBeats.sort(
      (a,b) =>
      (b.price || 0) -
      (a.price || 0)
    );

  }

  if (sort === "price_low") {

    filteredBeats.sort(
      (a,b) =>
      (a.price || 0) -
      (b.price || 0)
    );

  }

  // =========================
  // INTERFACE
  // =========================

  return (

    <div style={{ padding: "40px" }}>

      <h1>Marketplace de Beats</h1>

      {/* filtros */}

      <div
        style={{
          display: "flex",
          gap: "15px",
          marginTop: "20px"
        }}
      >

        <input
          placeholder="Buscar beat..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
        />

        <input
          placeholder="Filtrar BPM"
          value={bpmFilter}
          onChange={(e)=>setBpmFilter(e.target.value)}
        />

        <select
          value={sort}
          onChange={(e)=>setSort(e.target.value)}
        >

          <option value="">
            Ordenar
          </option>

          <option value="recent">
            Mais recentes
          </option>

          <option value="price_high">
            Preço maior
          </option>

          <option value="price_low">
            Preço menor
          </option>

        </select>

      </div>

      {/* grid */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
          "repeat(auto-fill,minmax(300px,1fr))",
          gap: "20px",
          marginTop: "30px"
        }}
      >

        {filteredBeats.map(beat => (

          <div
            key={beat.id}
            style={{
              background: "#111",
              padding: "20px",
              borderRadius: "10px"
            }}
          >

            <img
              src={beat.coverUrl || "/default-cover.jpg"}
              alt=""
              style={{
                width: "100%",
                borderRadius: "6px"
              }}
            />

            <h3>{beat.title}</h3>

            <p>
              Producer: {beat.producer?.name}
            </p>

            <p>
              BPM: {beat.bpm}
            </p>

            <button
              onClick={()=>playPreview(beat.previewUrl)}
              style={{
                padding:"10px",
                width:"100%"
              }}
            >
              ▶ Preview 30s
            </button>

            <div style={{marginTop:"20px"}}>

              {(licenses[beat.id] || []).map(license => (

                <div
                  key={license.id}
                  style={{
                    display:"flex",
                    justifyContent:"space-between",
                    marginBottom:"10px"
                  }}
                >

                  <span>
                    {license.name}
                  </span>

                  <span>
                    {license.price} AOA
                  </span>

                  <button
                    onClick={()=>
                      purchaseLicense(license.id)
                    }
                  >
                    Comprar
                  </button>

                </div>

              ))}

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}