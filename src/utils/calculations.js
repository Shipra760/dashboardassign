// Total income
export const getTotalIncome = (data) =>
  data && data.length > 0
    ? data
        .filter((t) => t.type === "income")
        .reduce((acc, t) => acc + Number(t.amount), 0)
    : 0;

// Total expense
export const getTotalExpense = (data) =>
  data && data.length > 0
    ? data
        .filter((t) => t.type === "expense")
        .reduce((acc, t) => acc + Number(t.amount), 0)
    : 0;