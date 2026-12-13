import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:8080/api/expenses",
    headers: {
        "Content-Type": "application/json",
    },
});

// Get all expenses
export const getExpenses = () => API.get("");

// Add expense
export const addExpense = (expense) => API.post("", expense);

// Update expense
export const updateExpense = (id, expense) =>
    API.put(`/${id}`, expense);

// Delete expense
export const deleteExpense = (id) =>
    API.delete(`/${id}`);