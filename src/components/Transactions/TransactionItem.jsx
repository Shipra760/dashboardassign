import { Badge } from "react-bootstrap/";

function TransactionItem({ t }) {
  return (
    <tr className="transaction-row">
      <td>{t.date}</td>

      <td className={`fw-semibold ${t.type === "income" ? "text-success" : "text-danger"}`}>
        ₹{t.amount}
      </td>

      <td>{t.category}</td>

      <td>
        <Badge bg={t.type === "income" ? "success" : "danger"}>
          {t.type}
        </Badge>
      </td>
    </tr>
  );
}

export default TransactionItem;