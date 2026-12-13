
function Budget({ monthlyBudget, setMonthlyBudget, monthlySpent }) {
  const remaining = Number(monthlyBudget) - monthlySpent;

  const percentage =
    monthlyBudget > 0
      ? (monthlySpent / monthlyBudget) * 100
      : 0;

  const exceeded = remaining < 0;

  return (
    <div className="budget-card">
      <h3>Monthly Budget</h3>

      <label>Set Your Budget (₹)</label>

      <input
        type="number"
        min="0"
        placeholder="Enter monthly budget"
        value={monthlyBudget}
        onChange={(e) => setMonthlyBudget(e.target.value)}
      />

      <div className="budget-details">
        <div>
          <span>Monthly Spent</span>
          <strong>₹{monthlySpent.toFixed(2)}</strong>
        </div>

        <div>
          <span>Remaining</span>
          <strong className={exceeded ? "danger" : "success"}>
            ₹{remaining.toFixed(2)}
          </strong>
        </div>
      </div>

      <div className="progress-bar">
        <div
          className={`progress-fill ${exceeded ? "exceeded" : ""}`}
          style={{
            width: `${Math.min(percentage, 100)}%`,
          }}
        ></div>
      </div>

      {exceeded && (
        <p className="budget-warning">
          Warning! You have exceeded your monthly budget.
        </p>
      )}
    </div>
  );
}

export default Budget;
