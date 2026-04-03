import TransactionItem from "./TransactionItem";

function TransactionList({ data }) {
  return (
    <div className="card dashboard-card mt-4 p-3">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0">Transactions</h5>
        <span className="text-muted small">{data.length} records</span>
      </div>

      <div className="table-responsive">
        <table className="table table-hover align-middle">
          
          <thead className="table-light">
            <tr>
              <th>Date</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Type</th>
            </tr>
          </thead>

          <tbody>
            {data.length > 0 ? (
              data.map((t) => (
                <TransactionItem
                  key={t.id}
                  t={{
                    ...t,
                    date: new Date(t.date).toLocaleDateString(),
                  }}
                />
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center text-muted py-4">
                  No transactions found
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
}

export default TransactionList;