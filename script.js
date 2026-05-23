const totalAmount = document.querySelector('#total-amount');
const incomeAmount = document.querySelector('#income-amount');
const expenseAmount = document.querySelector('#expense-amount');
const expenseList = document.querySelector('#expense-list');
const emptyMessage = document.querySelector('#empty-message');
const amount = document.querySelector('#amount');
const description = document.querySelector('#description');
const expenseButton = document.querySelector('#expense-button');
const incomeButton = document.querySelector('#income-button');
const addButton = document.querySelector('#add-button');
const clearButton = document.querySelector('#clear-button');
const errorMessage = document.querySelector('#error-message');
const errorContainer = document.querySelector('.error-message-container');

// On page load set default toggle to expense button
expenseButton.classList.add('active')
let transactions = [];
let transactionType = 'expense';

expenseButton.addEventListener('click', () => {
    expenseButton.classList.add('active');
    incomeButton.classList.remove('active');
    transactionType = 'expense';
});

incomeButton.addEventListener('click', () => {
    incomeButton.classList.add('active');
    expenseButton.classList.remove('active')
    transactionType = 'income';
});

function addTransaction() {

    errorContainer.classList.add('hidden');
    errorContainer.classList.remove('visible');
    errorMessage.textContent = '';
    const amountValue = parseFloat(amount.value);
    const descriptionValue = description.value.trim();
    
    // validate inputs for amount and description
    if (isNaN(amountValue) || amountValue <= 0) {
        errorMessage.textContent = ('Enter a valid amount');
        errorContainer.classList.remove('hidden')
        errorContainer.classList.add('visible');
        return;
    }

    if (descriptionValue === '') {
        errorMessage.textContent = ('Enter a description');
        errorContainer.classList.remove('hidden')
        errorContainer.classList.add('visible');
        return;
    }

    // If both inputs are valid then create transaction object
    const transaction = {
        id: Date.now(),
        description: descriptionValue,
        amount: amountValue,
        type: transactionType
    };

    // push new transaction object into transactions card
    transactions.push(transaction);

    saveToLocalStorage();
    renderTransactions();
    updateTotals();

    amount.value = '';
    description.value = '';
    expenseButton.classList.add('active');
    incomeButton.classList.remove('active');
    transactionType = 'expense';
}

function renderTransactions() {
    // Clear current list to prevent duplicates
    expenseList.innerHTML = '';

    // Check if transaction list is already empty or not and display message
    if (transactions.length === 0) {
        emptyMessage.classList.remove('hidden');
        emptyMessage.classList.add('visible');
        return;
    }

    // remove message if there are transactions
    emptyMessage.classList.remove('visible');
    emptyMessage.classList.add('hidden');

    transactions.forEach((transaction) => {
        // Create new list element for each transaction inside the array
        const li = document.createElement('li');

        // list transaction type is the newly inputted user type not the global default
        li.classList.add(transaction.type);

        // add list description
        li.innerHTML = `
            <div class = 'list-inner-left'>
                <span>${transaction.description}</span>
            </div>
            <div class = 'list-inner-right'></div>
                <span>${transaction.type === 'expense' ? '-': '+'}$${transaction.amount.toFixed(2)}</span>
            <button class = 'delete-button' data-id=${transaction.id}>Delete</button>
        `;
        
        // append the list to expense list
        expenseList.appendChild(li);

    });
}

function updateTotals() {
        
    let totalBalance = 0;
    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach((transaction) => {


        // Check the transaction type and update current totals
        if (transaction.type === 'income') {
            totalBalance = totalBalance + transaction.amount;
            totalIncome = totalIncome + transaction.amount;
        }   else {
            totalBalance = totalBalance - transaction.amount;
            totalExpense = totalExpense + transaction.amount;
        }
            
    });
        
    // Update DOM
    totalAmount.textContent = `$${totalBalance.toFixed(2)}`;
    incomeAmount.textContent = `$${totalIncome.toFixed(2)}`;
    expenseAmount.textContent = `$${totalExpense.toFixed(2)}`;

}

function saveToLocalStorage() {
    // save transaction data
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

function loadFromLocalStorage() {
    // load transaction data
    const data = JSON.parse(localStorage.getItem('transactions'));
    if (data) {
        transactions = data;
    }
    renderTransactions();
    updateTotals();
}

function deleteTransaction(id) {
    transactions = transactions.filter((transaction) => transaction.id !== id);

    saveToLocalStorage();
    loadFromLocalStorage();
    updateTotals();
}

expenseList.addEventListener('click', (event) => {
    if (event.target.classList.contains('delete-button')) {
        const id = Number(event.target.dataset.id);
        deleteTransaction(id);
    }
});

addButton.addEventListener('click', addTransaction);

clearButton.addEventListener('click', () => {
    amount.value = '';
    description.value = '';
    expenseButton.classList.add('active');
    incomeButton.classList.remove('active');
    transactionType = 'expense';
});



loadFromLocalStorage();
