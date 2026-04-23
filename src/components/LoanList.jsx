import BankCard from "./BankCard";
import { loans } from "../data/loans";

export default function LoanList() {
  return (
    <main>
      <div className="all">
        {loans.map((loan) => (
          <BankCard key={loan.id} loan={loan} />
        ))}
      </div>
    </main>
  );
}