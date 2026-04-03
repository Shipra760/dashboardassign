import { Card } from "react-bootstrap";

function SummaryCard({ title, amount, color }) {
  return (
    <Card className="summary-card">
      <div className="d-flex justify-content-between align-items-center">
        
        <div>
          <p className="text-muted mb-1">{title}</p>
          <h3 className={`fw-bold text-${color}`}>₹{amount}</h3>
        </div>

        {/* Icon */}
        <div className={`icon-box bg-${color}`}>
          💰
        </div>

      </div>
    </Card>
  );
}

export default SummaryCard;