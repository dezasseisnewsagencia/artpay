export default function WalletCards({ wallet }) {
  return (
    <div className="cards">
      <div className="card">
        <h4>Saldo disponível</h4>
        <div className="value">{wallet.balance} USD</div>
      </div>

      <div className="card">
        <h4>Total de vendas</h4>
        <div className="value">
          {wallet.purchases?.reduce((t, p) => t + p.amount, 0) || 0} USD
        </div>
      </div>

      <div className="card">
        <h4>Levantado</h4>
        <div className="value">
          {wallet.withdrawals?.reduce((t, w) => t + w.amount, 0) || 0} USD
        </div>
      </div>
    </div>
  );
}
