import { useState } from "react";

function AddTransaction({ addTransaction }) {
  const [form, setForm] = useState({
    amount: "",
    category: "",
    type: "expense",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.amount || !form.category) return;

    addTransaction({
      ...form,
      amount: Number(form.amount),
      id: Date.now(),
      date: new Date().toISOString().split("T")[0],
    });

    setForm({ amount: "", category: "", type: "expense" });
  };

  return (
    <div className="card dashboard-card p-3 mb-4">

      <h5 className="mb-3">Add Transaction</h5>

      <form onSubmit={handleSubmit}>
        <div className="row g-3">

          {/* Amount */}
          <div className="col-md-3">
            <label className="form-label">Amount</label>
            <input
              type="number"
              className="form-control"
              placeholder="Enter amount"
              value={form.amount}
              onChange={(e) =>
                setForm({ ...form, amount: e.target.value })
              }
            />
          </div>

          {/* Category */}
          <div className="col-md-3">
            <label className="form-label">Category</label>
            <input
              className="form-control"
              placeholder="e.g. Food"
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value })
              }
            />
          </div>

          {/* Type */}
          <div className="col-md-3">
            <label className="form-label">Type</label>
            <select
              className="form-select"
              value={form.type}
              onChange={(e) =>
                setForm({ ...form, type: e.target.value })
              }
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>

          {/* Button */}
          <div className="col-md-3 d-flex align-items-end">
            <button className="btn btn-primary w-100">
              + Add Transaction
            </button>
          </div>

        </div>
      </form>
    </div>
  );
}

export default AddTransaction;