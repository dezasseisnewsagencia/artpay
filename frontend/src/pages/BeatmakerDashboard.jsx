import { useEffect, useState } from "react";
import api from "../services/api";

export default function BeatmakerDashboard(){

  const [beats,setBeats] = useState([]);

  useEffect(()=>{
    loadBeats();
  },[]);

  const loadBeats = async ()=>{

    const res = await api.get("/beats/my-beats");

    setBeats(res.data);

  };

  return(

    <div>

      <h1>Dashboard Beatmaker</h1>

      <div style={{display:"flex",gap:"20px",marginTop:"20px"}}>

        <div style={{background:"#111",padding:"20px",borderRadius:"8px"}}>
          <h3>Total Beats</h3>
          <p>{beats.length}</p>
        </div>

        <div style={{background:"#111",padding:"20px",borderRadius:"8px"}}>
          <h3>Total Vendas</h3>
          <p>0</p>
        </div>

        <div style={{background:"#111",padding:"20px",borderRadius:"8px"}}>
          <h3>Receita</h3>
          <p>0 AOA</p>
        </div>

      </div>

    </div>

  );

}