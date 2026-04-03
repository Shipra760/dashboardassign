import SummaryCard from "./SummaryCard";

function DashboardStats({ balance, income, expense }) {
  return (
    <div className="mb-4">
      
      {/* Section Title */}
      <h5 className="mb-3 fw-semibold">Overview</h5>

      <div className="row g-4">
        <div className="col-lg-4 col-md-6 col-sm-12">
          <SummaryCard title="Total Balance" amount={balance} color="primary" />
        </div>

        <div className="col-lg-4 col-md-6 col-sm-12">
          <SummaryCard title="Total Income" amount={income} color="success" />
        </div>

        <div className="col-lg-4 col-md-6 col-sm-12">
          <SummaryCard title="Total Expenses" amount={expense} color="danger" />
        </div>
      </div>
    </div>
  );
}

export default DashboardStats;