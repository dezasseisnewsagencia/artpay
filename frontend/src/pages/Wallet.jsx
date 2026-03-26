import { useEffect,useState } from "react";
import axios from "axios";

export default function Wallet(){

  const [balance,setBalance] = useState(0);

  useEffect(()=>{
    loadWallet();
  },[]);

  const loadWallet = async ()=>{

    const token = localStorage.getItem("token");

    const res = await axios.get(
      "http://localhost:3000/users/me",
      {
        headers:{
          Authorization:`Bearer ${token}`
        }
      }
    );

    setBalance(res.data.balance);

  };

  return(

    <div>

      <h1>Carteira</h1>

      <div style={{
        background:"#111",
        padding:"20px",
        borderRadius:"8px"
      }}>

        <h2>Saldo disponível</h2>

        <h1>{balance} AOA</h1>

      </div>

    </div>

  );

}