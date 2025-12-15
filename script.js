// Simple Expense Tracker - script.js

// Elements
const balanceEl = document.getElementById('balance');
const moneyPlusEl = document.getElementById('money-plus');
const moneyMinusEl = document.getElementById('money-minus');
const listEl = document.getElementById('list');
const form = document.getElementById('expense-form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');
const category = document.getElementById('category');
const dateInput = document.getElementById('date');

const filterCategory = document.getElementById('filter-category');
const filterDate = document.getElementById('filter-date');
const clearFiltersBtn = document.getElementById('clear-filters');

const LOCAL_KEY = 'expenses_app_v1';

// Load from localStorage or start with empty
let transactions = JSON.parse(localStorage.getItem(LOCAL_KEY)) || [];

// Helpers
function save() {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(transactions));
}

function formatCurrency(num) {
  // Use Indian rupee formatting; change to Intl as needed
  return '₹' + Number(num).toFixed(2);
}

function calculateAndRender() {
  const amounts = transactions.map(t => Number(t.amount));
  const total = amounts.reduce((a,b)=> a + b, 0);
  const income = amounts.filter(n=> n>0).reduce((a,b)=> a + b, 0);
  const expense = amounts.filter(n=> n<0).reduce((a,b)=> a + b, 0);

  balanceEl.textContent = formatCurrency(total);
  moneyPlusEl.textContent = formatCurrency(income);
  moneyMinusEl.textContent = formatCurrency(Math.abs(expense));

  renderList();
  save();
}

function renderList(filtered = null) {
  // if filtered provided, use it; else show all
  const data = filtered || transactions;
  listEl.innerHTML = '';
  if(data.length === 0){
    listEl.innerHTML = '<li>No transactions yet</li>';
    return;
  }

  data.slice().reverse().forEach(t => {
    const sign = Number(t.amount) < 0 ? '-' : '+';
    const li = document.createElement('li');
    li.classList.add(Number(t.amount) < 0 ? 'expense' : 'income');

    li.innerHTML = `
      <div>
        <strong>${t.text}</strong>
        <div style="font-size:0.85rem;color:#666">${t.category || 'Uncategorized'} • ${t.date || ''}</div>
      </div>
      <div>
        <span>${formatCurrency(t.amount)}</span>
        <button class="delete" data-id="${t.id}">✖</button>
      </div>
    `;
    listEl.appendChild(li);
  });
}

// Add transaction
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const textVal = text.value.trim();
  const amountVal = amount.value.trim();
  if(textVal === '' || amountVal === '') return alert('Please add text and amount');

  const tx = {
    id: Date.now().toString(),
    text: textVal,
    amount: Number(parseFloat(amountVal).toFixed(2)),
    category: category.value.trim(),
    date: dateInput.value || new Date().toISOString().slice(0,10)
  };

  transactions.push(tx);
  text.value = '';
  amount.value = '';
  category.value = '';
  dateInput.value = '';
  calculateAndRender();
});

// Delete
listEl.addEventListener('click', (e) => {
  if(e.target.classList.contains('delete')){
    const id = e.target.dataset.id;
    transactions = transactions.filter(t => t.id !== id);
    calculateAndRender();
  }
});

// Filters
function applyFilters(){
  const cat = filterCategory.value.trim().toLowerCase();
  const fDate = filterDate.value;

  let filtered = transactions;
  if(cat) filtered = filtered.filter(t => (t.category || '').toLowerCase().includes(cat));
  if(fDate) filtered = filtered.filter(t => t.date === fDate);

  calculateAndRender(); // re-render base totals and save
  renderList(filtered);
}

filterCategory.addEventListener('input', applyFilters);
filterDate.addEventListener('change', applyFilters);
clearFiltersBtn.addEventListener('click', () => {
  filterCategory.value = '';
  filterDate.value = '';
  calculateAndRender();
});

// Initial render
calculateAndRender();
