function Insights({ income, expense }) {
  const savings = income - expense;

  return (
    <div className="card dashboard-card shadow-sm mt-4 p-3">

      <h5 className="mb-3">📊 Insights</h5>

      {/* Income */}
      <div className="insight-row d-flex justify-content-between mb-2">
        <span>Income</span>
        <span className="text-success fw-semibold">₹{income}</span>
      </div>

      {/* Expense */}
      <div className="insight-row d-flex justify-content-between mb-2">
        <span>Expense</span>
        <span className="text-danger fw-semibold">₹{expense}</span>
      </div>

      <hr />

      {/* Savings */}
      <div className="insight-row d-flex justify-content-between fw-bold">
        <span>Savings</span>
        <span className={savings >= 0 ? "text-success" : "text-danger"}>
          ₹{savings}
        </span>
      </div>
    </div>
  );
}

export default Insights;