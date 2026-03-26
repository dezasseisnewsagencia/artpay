import { useEffect,useState } from "react";
import axios from "axios";

export default function Beats(){

  const [beats,setBeats] = useState([]);

  useEffect(()=>{
    loadBeats();
  },[]);

  const loadBeats = async()=>{

    const token = localStorage.getItem("token");

    const res = await axios.get(
      "http://localhost:3000/beats/my-beats",
      {
        headers:{
          Authorization:`Bearer ${token}`
        }
      }
    );

    setBeats(res.data);

  };

  return(

    <div>

      <h1>Meus Beats</h1>

      {beats.length === 0 && (
        <p>Nenhum beat enviado ainda.</p>
      )}

      {beats.map((beat)=>(
        <div key={beat.id}>
          <h3>{beat.title}</h3>
          <p>BPM: {beat.bpm}</p>
        </div>
      ))}

    </div>

  );

}