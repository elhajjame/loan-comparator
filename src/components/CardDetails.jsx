export default function CardDetails({loan}) {
    return (
        <div className="details-card" id={`detail-${loan.id}`}>
            <div className="detail-box duration">
                <img src="/calendar_today.png" alt="calendar-icon" />
                <div>
                    <span>Duration</span>
                    <h4>{loan.duration} Years</h4>
                </div>
            </div>
            <div className="detail-box monthly">
                <img src="/credit_card.png" alt="calendar-icon" />
                <div>
                    <span>Monthly</span>
                    <h4>{loan.monthly} Dhs</h4>
                </div>
            </div>
            <div className="detail-box total-cost">
                <img src="/wallet.png" alt="wallet-icon" />
                <div>
                    <span>Total Cost</span>
                    <h4>{loan.totalCost} Dhs</h4>
                </div>
            </div>
        </div>
    )
}