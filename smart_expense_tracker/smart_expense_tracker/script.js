const budget = 15000;

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const form = document.getElementById("expenseForm");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const expenseList = document.getElementById("expenseList");

function saveExpenses() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function updateDashboard() {
  let total = 0;

  for (let i = 0; i < expenses.length; i++) {
    total = total + expenses[i].amount;
  }

  document.getElementById("budget").textContent = "₹" + budget.toLocaleString("en-IN");
  document.getElementById("total").textContent = "₹" + total.toLocaleString("en-IN");
  document.getElementById("remaining").textContent = "₹" + (budget - total).toLocaleString("en-IN");

  if (total > budget) {
    document.getElementById("remaining").style.color = "red";
  } else {
    document.getElementById("remaining").style.color = "#198754";
  }
}

function displayExpenses() {
  expenseList.innerHTML = "";

  if (expenses.length === 0) {
    expenseList.innerHTML = '<tr><td colspan="5" class="text-center text-muted">No expenses added yet.</td></tr>';
    updateDashboard();
    return;
  }

  for (let i = 0; i < expenses.length; i++) {
    const expense = expenses[i];
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${escapeHTML(expense.title)}</td>
      <td>${escapeHTML(expense.category)}</td>
      <td>₹${expense.amount.toLocaleString("en-IN")}</td>
      <td>${expense.date}</td>
      <td><button class="btn btn-sm btn-outline-danger" onclick="deleteExpense(${i})">Delete</button></td>
    `;

    expenseList.appendChild(row);
  }

  updateDashboard();
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, function (character) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    }[character];
  });
}

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);
  const category = categoryInput.value;

  if (title === "" || amount <= 0 || !Number.isFinite(amount)) {
    alert("Please enter a valid expense name and amount.");
    return;
  }

  const newExpense = {
    title: title,
    amount: amount,
    category: category,
    date: new Date().toLocaleDateString("en-IN")
  };

  expenses.push(newExpense);
  saveExpenses();
  displayExpenses();
  form.reset();
  titleInput.focus();
});

function deleteExpense(index) {
  expenses.splice(index, 1);
  saveExpenses();
  displayExpenses();
}

document.getElementById("clearBtn").addEventListener("click", function() {
  if (expenses.length === 0) return;

  const confirmClear = confirm("Are you sure you want to delete all expenses?");
  if (confirmClear) {
    expenses = [];
    saveExpenses();
    displayExpenses();
  }
});

displayExpenses();
