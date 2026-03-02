import React, { useState } from 'react';
import './Budgettracker.css';

function Budgettracker() {
  const [income, setIncome] = useState(0);
  const [expenses, setExpenses] = useState([]);
  const [expenseName, setExpenseName] = useState('');
  const [expenseAmount, setExpenseAmount] = useState('');

  const handleIncomeChange = (e) => {
    setIncome(e.target.value);
  };

  const handleExpenseNameChange = (e) => {
    setExpenseName(e.target.value);
  };

  const handleExpenseAmountChange = (e) => {
    setExpenseAmount(e.target.value);
  };

  const addExpense = () => {
    if (expenseName && expenseAmount) {
      const newExpense = {
        name: expenseName,
        amount: parseFloat(expenseAmount),
      };
      setExpenses([...expenses, newExpense]);
      setExpenseName('');
      setExpenseAmount('');
    }
  };

  const getTotalExpenses = () => {
    return expenses.reduce((total, expense) => total + expense.amount, 0);
  };

  const getBalance = () => {
    return income - getTotalExpenses();
  };

  return (
    <div className="App">
      <h1>Budget Tracker</h1>
      <div className="income-section">
        <h2>Set Income</h2>
        <input
          type="number"
          value={income}
          onChange={handleIncomeChange}
          placeholder="Enter your income"
        />
      </div>

      <div className="expense-section">
        <h2>Add Expense</h2>
        <input
          type="text"
          value={expenseName}
          onChange={handleExpenseNameChange}
          placeholder="Expense name"
        />
        <input
          type="number"
          value={expenseAmount}
          onChange={handleExpenseAmountChange}
          placeholder="Expense amount"
        />
        <button onClick={addExpense}>Add Expense</button>
      </div>

      <div className="expenses-list">
        <h2>Expenses</h2>
        <ul>
          {expenses.map((expense, index) => (
            <li key={index}>
              {expense.name}: ${expense.amount}
            </li>
          ))}
        </ul>
      </div>

      <div className="summary">
        <h2>Summary</h2>
        <p>Total Expenses: ${getTotalExpenses()}</p>
        <p>Balance: ${getBalance()}</p>
      </div>
    </div>
  );
}

export default Budgettracker;
