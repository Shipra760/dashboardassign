function FilterBar({ filter, setFilter }) {
  return (
    <div className="row mb-3">
      <div className="col-md-4 col-sm-12">
        <select
          className="form-select shadow-sm"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All Transactions</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>
    </div>
  );
}

export default FilterBar;