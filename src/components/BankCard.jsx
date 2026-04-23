import CardDetails from "./CardDetails";

export default function BankCard({ loan }) {
    function showDetails(){
        document.getElementById(`detail-${loan.id}`).classList.toggle('show')
    }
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
        <button onClick={showDetails}>Show Details</button>
      </div>
      <CardDetails loan={loan}/>
    </div>
    
  );
}