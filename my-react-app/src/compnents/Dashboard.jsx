
import { Wallet, IndianRupee, ReceiptText, TrendingUp } from "lucide-react";
import { useState, useEffect } from "react";
import {
    getExpenses,
    addExpense,
    updateExpense,
    deleteExpense
} from "../services/expenseService";
import Budget from "./Budget";
import ExpenseForm from "./ExpenseForm";
import Filters from "./Filters";


function Dashboard() {
    const [expenses, setExpenses] = useState([]);

    const [editingExpense, setEditingExpense] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [monthlyBudget, setMonthlyBudget] = useState("");

    const budget = 5000;


    const totalSpent = expenses.reduce(
        (total, expense) => total + expense.amount, 0
    );

    const currentMonth = new Date().toISOString().slice(0, 7);

const monthlySpent = expenses
  .filter((expense) => expense.date.startsWith(currentMonth))
  .reduce((total, expense) => total + Number(expense.amount), 0);

    const remaining = budget - totalSpent;
    const normalizedSearchTerm = searchTerm.trim().toLowerCase();
    const filteredExpenses = expenses.filter((expense) => {
        const matchesSearch = expense.title.toLowerCase().includes(normalizedSearchTerm);
        const matchesCategory =
            selectedCategory === "All" || expense.category === selectedCategory;
        const matchesStartDate = !startDate || expense.date >= startDate;
        const matchesEndDate = !endDate || expense.date <= endDate;

        return matchesSearch && matchesCategory && matchesStartDate && matchesEndDate;
    });

   async function handleAddExpense(newExpense) {
    try {
        const response = await addExpense(newExpense);

        setExpenses((prev) =>
            [...prev, response.data].sort(
                (a, b) => new Date(b.date) - new Date(a.date)
            )
        );

        console.log("Expense added:", response.data);

    } catch (error) {
        console.error("Error adding expense:", error);
        throw error;
    }
}

    function handleEditExpense(expense) {
        setEditingExpense(expense);
    }

   async function handleUpdateExpense(updatedExpense) {
    try {
        const response = await updateExpense(
            updatedExpense.id,
            updatedExpense
        );

        setExpenses((prev) =>
            prev.map((expense) =>
                expense.id === updatedExpense.id
                    ? response.data
                    : expense
            ).sort((a, b) => new Date(b.date) - new Date(a.date))
        );

        setEditingExpense(null);

        console.log("Expense updated:", response.data);

    } catch (error) {
        console.error("Error updating expense:", error);
        throw error;
    }
}

    async function handleDeleteExpense(id) {
    if (window.confirm("Are you sure you want to delete this expense?")) {
        try {
            await deleteExpense(id);

            setExpenses((prev) =>
                prev.filter((expense) => expense.id !== id)
            );

            if (editingExpense?.id === id) {
                setEditingExpense(null);
            }

            console.log("Expense deleted:", id);

        } catch (error) {
            console.error("Error deleting expense:", error);
            alert("Failed to delete expense. Please try again.");
        }
    }
}

   useEffect(() => {
    fetchExpenses();
}, []);

async function fetchExpenses() {
    try {
        const response = await getExpenses();

        setExpenses(
            response.data.sort(
                (a, b) => new Date(b.date) - new Date(a.date)
            )
        );

        console.log("Expenses fetched:", response.data);

    } catch (error) {
        console.error("Error fetching expenses:", error);
    }
}

    return (
        <main className="dashboard">

            <header className="page-header">
                <div>
                    <p className="eyebrow">PERSONAL FINANCE</p>
                    <h1>Expense Tracker</h1>
                    <p className="subtitle">
                        Track your spending and manage your budget.
                    </p>
                </div>
                <span className="month-label">December 2026</span>
            </header>

            <section className="summary-grid">
                <article className="summary-card">
                    <div className="card-icon green">
                        <IndianRupee size={20} />
                    </div>
                    <p>Total spent</p>
                    <h2>₹{totalSpent.toLocaleString("en-IN")}</h2>
                </article>

                <article className="summary-card">
                    <div className="card-icon blue">
                        <Wallet size={20} />
                    </div>
                    <p>Remaining budget</p>
                    <h2>₹{remaining.toLocaleString("en-IN")}</h2>
                </article>

                <article className="summary-card">
                    <div className="card-icon purple">
                        <ReceiptText size={20} />
                    </div>
                    <p>Total expenses</p>
                    <h2>{expenses.length}</h2>
                </article>

                <article className="summary-card">
                    <div className="card-icon orange">
                        <TrendingUp size={20} />
                    </div>
                    <p>Highest category</p>
                    <h2>Food</h2>
                </article>
            </section>

            <Budget
    monthlyBudget={monthlyBudget}
    setMonthlyBudget={setMonthlyBudget}
    monthlySpent={monthlySpent}
/>

            <ExpenseForm
                key={editingExpense ? editingExpense.id : "new"}
                editingExpense={editingExpense}
                onAddExpense={handleAddExpense}
                onUpdateExpense={handleUpdateExpense}
            />

            <Filters
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                startDate={startDate}
                setStartDate={setStartDate}
                endDate={endDate}
                setEndDate={setEndDate}
            />

            <section className="panel">
                <div className="section-heading">
                    <div>
                        <h3>Recent expenses</h3>
                        <p className="muted">Your latest recorded transactions</p>
                    </div>
                    <span className="count-label">
                        {filteredExpenses.length} records
                    </span>
                </div>

                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Expense</th>
                                <th>Category</th>
                                <th>Date</th>
                                <th className="amount-cell">Amount</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredExpenses.map((expense) => (
                                <tr key={expense.id}>
                                    <td className="expense-title">
                                        {expense.title}
                                    </td>

                                    <td>
                                        <span className="category-label">
                                            {expense.category}
                                        </span>
                                    </td>

                                    <td>
                                        {new Date(
                                            `${expense.date}T00:00:00`
                                        ).toLocaleDateString("en-IN")}
                                    </td>

                                    <td className="amount-cell">
                                        ₹{expense.amount.toLocaleString("en-IN")}
                                    </td>

                                    <td>
                                        <button
                                            className="edit-btn"
                                            onClick={() => handleEditExpense(expense)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-btn"
                                            onClick={() => handleDeleteExpense(expense.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {filteredExpenses.length === 0 && (
                                <tr>
                                    <td colSpan="5">No expenses found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

        </main>
    );
}

export default Dashboard;
