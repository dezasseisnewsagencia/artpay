import { useState } from "react";
import api from "../services/api";

export default function WithdrawModal({ onClose, onSuccess }) {
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  async function submit() {
    try {
      await api.post("/withdrawals", { amount: Number(amount) });
      onSuccess();
      onClose();
    } catch {
      setError("Saldo insuficiente ou erro no pedido.");
    }
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Solicitar levantamento</h3>

        {error && <p style={{ color: "#f87171" }}>{error}</p>}

        <input
          className="input"
          type="number"
          placeholder="Valor"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
          <button className="btn-primary" onClick={submit}>
            Confirmar
          </button>
          <button className="btn-secondary" onClick={onClose}>
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
