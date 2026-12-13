
import { useState } from "react";

function getLocalDateString() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function ExpenseForm({ onAddExpense, onUpdateExpense, editingExpense }) {

    const [title, setTitle] = useState(editingExpense?.title || "");
    const [amount, setAmount] = useState(String(editingExpense?.amount ?? ""));
    const [category, setCategory] = useState(editingExpense?.category || "Food");
    const [date, setDate] = useState(editingExpense?.date || getLocalDateString());

    const [error, setError] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();

        if (!title.trim()) {
            setError("Please enter an expense title.");
            return;
        }

        if (!amount || Number(amount) <= 0 || !Number.isFinite(Number(amount))) {
            setError("Amount must be greater than zero.");
            return;
        }

        if (!date || Number.isNaN(Date.parse(date))) {
            setError("Please select a valid date.");
            return;
        }

        const expense = {
            ...(editingExpense ? { id: editingExpense.id } : {}),
            title: title.trim(),
            amount: Number(amount),
            category,
            date
        };

        try {
            if (editingExpense) {
                await onUpdateExpense(expense);
            } else {
                await onAddExpense(expense);
            }

            setTitle("");
            setAmount("");
            setCategory("Food");
            setDate(getLocalDateString());
            setError("");
        } catch {
            setError("Failed to save expense. Please try again.");
        }
    }

    return (
        <section className="panel expense-form-panel">

            <div className="section-heading">
                <div>
                    <h3>
                        {editingExpense ? "Edit Expense" : "Add New Expense"}
                    </h3>
                    <p className="muted">
                        Enter your expense details below.
                    </p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="expense-form">

                <div className="form-group">
                    <label>Expense Title</label>
                    <input
                        type="text"
                        placeholder="e.g. Lunch"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Amount (₹)</label>
                    <input
                        type="number"
                        placeholder="Enter amount"
                        min="0.01"
                        step="0.01"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Category</label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="Food">Food</option>
                        <option value="Travel">Travel</option>
                        <option value="Shopping">Shopping</option>
                        <option value="Bills">Bills</option>
                        <option value="Entertainment">Entertainment</option>
                        <option value="Others">Others</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Expense Date</label>
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                    />
                </div>

                {error && (
                    <p className="form-error">{error}</p>
                )}

                <div className="full-width">
                    <button type="submit" className="submit-btn">
                        {editingExpense ? "Save Changes" : "Add Expense"}
                    </button>
                </div>

            </form>
        </section>
    );
}

export default ExpenseForm;
