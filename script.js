
const expenseForm = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");

let expenses = [];

const budget = 1000;

expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const amount = Number(document.getElementById("amount").value);
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;

    if (amount <= 0 || !Number.isFinite(amount)) {
        alert("Please enter a valid amount.");
        return;
    }

    const expense = {
        name: name,
        amount: amount,
        category: category,
        date: date
    };

    expenses.push(expense);

    displayExpenses();
    updateSummary();

    expenseForm.reset();
});

function displayExpenses() {
    expenseList.innerHTML = "";

    expenses.forEach(function(expense) {
        const row = document.createElement("tr");

        [expense.name, "$" + expense.amount.toFixed(2),
         expense.category, expense.date].forEach(function(value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        expenseList.appendChild(row);
    });
}

function updateSummary() {
    const total = expenses.reduce(function(sum, expense) {
        return sum + expense.amount;
    }, 0);

    document.getElementById("budget").textContent = budget.toFixed(2);
    document.getElementById("total").textContent = total.toFixed(2);
    document.getElementById("remaining").textContent =
        (budget - total).toFixed(2);
}

updateSummary();
