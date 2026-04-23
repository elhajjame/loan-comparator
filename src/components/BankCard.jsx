export default function BankCard({ loan }) {
  return (
    <div className={`card ${loan.recommended ? "borderREc" : ""}`}>
      <div className="card-header">
        <h2>{loan.provider}</h2>
        {loan.recommended && <span className="badge">Recommended</span>}
      </div>

      <div className="card-body">
        <div className="row">
          <span>💲 Amount</span>
          <span>{loan.amount}</span>
        </div>

        <div className="row">
          <span>% Interest Rate</span>
          <span>{loan.interest}</span>
        </div>
      </div>

      <div className="card-footer">
        <span>Show Details</span>
      </div>
    </div>
  );
}