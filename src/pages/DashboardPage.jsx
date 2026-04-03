import { useState } from "react";
import Layout from "../components/Common/Layout"; // Layout component
import AddTransaction from "../components/AddTransaction"; // Add transaction form
import SummaryCard from "../components/Dashboard/SummaryCard"; // Card for stats
import BalanceChart from "../components/Charts/BalanceChart"; // Chart component
import CategoryChart from "../components/Charts/CategoryChart"; // Chart component
import TransactionList from "../components/Transactions/TransactionList"; // Table for transactions
import { initialData } from "../data/mockTransactions"; // Mock data

function DashboardPage() {
  const [data, setData] = useState(initialData);

  const income = data
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + Number(b.amount), 0);

  const expense = data
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + Number(b.amount), 0);

  const balance = income - expense;

  const addTransaction = (newTx) => {
    setData([newTx, ...data]);
  };

  return (
    <Layout>
      {(role) => (
        <div className="container-fluid py-4">

          {/* Admin Section */}
          {role === "admin" && (
            <div className="mb-4">
              <AddTransaction addTransaction={addTransaction} />
            </div>
          )}

          {/* Summary Cards */}
          <div className="row g-4 mb-4">
            <div className="col-md-4">
              <SummaryCard title="Total Balance" amount={balance} color="primary" />
            </div>
            <div className="col-md-4">
              <SummaryCard title="Income" amount={income} color="success" />
            </div>
            <div className="col-md-4">
              <SummaryCard title="Expenses" amount={expense} color="danger" />
            </div>
          </div>

          {/* Charts */}
          <div className="row g-4 mb-4">
            <div className="col-lg-6">
              <div className="card dashboard-card p-3">
                <h5 className="mb-3">Balance Trend</h5>
                <BalanceChart data={data} />
              </div>
            </div>

            <div className="col-lg-6">
              <div className="card dashboard-card p-3">
                <h5 className="mb-3">Category Breakdown</h5>
                <CategoryChart data={data} />
              </div>
            </div>
          </div>

          {/* Transactions */}
          <div className="card dashboard-card p-3">
            <h5 className="mb-3">Transactions</h5>
            <TransactionList data={data} />
          </div>

        </div>
      )}
    </Layout>
  );
}
export default DashboardPage;