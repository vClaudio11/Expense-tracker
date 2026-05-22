const totalAmount = document.querySelector('#total-amount');
const incomeAmount = document.querySelector('#income-amount');
const expenseAmount = document.querySelector('expense-amount');
const expenseList = document.querySelector('#expense-list');
const emptyMessage = document.querySelector('#empty-message');
const amount = document.querySelector('#amount');
const description = document.querySelector('#description');
const expenseButton = document.querySelector('#expense-button');
const incomeButton = document.querySelector('#income-button');
const addButton = document.querySelector('#add-button');
const clearButton = document.querySelector('#clear-button');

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