// ============================
// TOAST NOTIFICATIONS
// ============================
function showToast(message, duration = 3000) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('show');
  }, 100);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ============================
// DARK / LIGHT MODE TOGGLE
// ============================
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
  localStorage.setItem('darkMode', document.body.classList.contains('dark'));
});

// Load theme from localStorage
if(localStorage.getItem('darkMode') === 'true') {
  document.body.classList.add('dark');
  themeToggle.textContent = '☀️';
}

// ============================
// CART FUNCTIONALITY WITH LOCALSTORAGE
// ============================
let cart = JSON.parse(localStorage.getItem('cart')) || [];
const cartBtn = document.getElementById('cartBtn');

function updateCartStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

cartBtn.addEventListener('click', () => {
  if(cart.length === 0){
    showToast("Your cart is empty!");
  } else {
    let items = cart.map(item => `${item.name} - R${item.price}`).join("\n");
    showToast(`Cart Items:\n${items}`, 5000);
  }
});

function addToCart(name, price) {
  cart.push({name, price});
  updateCartStorage();
  showToast(`${name} added to cart!`);
}

// Attach to existing cards
document.querySelectorAll('.card button').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.parentElement;
    const name = card.querySelector('h3').textContent;
    const price = card.querySelector('p').textContent.replace('R','').replace(' / month','');
    addToCart(name, price);
  });
});

// ============================
// SEARCH LISTINGS
// ============================
const searchInput = document.getElementById('search');
const listingCards = document.getElementById('listingCards');

searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();
  listingCards.querySelectorAll('.card').forEach(card => {
    const title = card.querySelector('h3').textContent.toLowerCase();
    card.style.display = title.includes(query) ? 'block' : 'none';
  });
});

// ============================
// POST AD DYNAMICALLY
// ============================
const postForm = document.getElementById('postForm');
const postMessage = document.getElementById('postMessage');

postForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const [nameInput, priceInput, imageInput, descInput] = postForm.elements;
  const name = nameInput.value;
  const price = priceInput.value;
  const image = imageInput.value;
  const desc = descInput.value;

  const newCard = document.createElement('div');
  newCard.classList.add('card');
  newCard.innerHTML = `
    <img src="${image}" alt="${name}">
    <h3>${name}</h3>
    <p>R${price}</p>
    <p>${desc}</p>
    <button>Add to Cart</button>
    <button class="viewBtn">View</button>
  `;

  // Add buttons functionality
  newCard.querySelector('button').addEventListener('click', () => addToCart(name, price));
  newCard.querySelector('.viewBtn').addEventListener('click', () => openModal({name, price, image, desc}));

  listingCards.appendChild(newCard);
  postForm.reset();
  showToast(`Ad "${name}" posted successfully!`);
});

// ============================
// NEWSLETTER SUBSCRIPTION
// ============================
const newsletterForm = document.getElementById('newsletterForm');

newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = newsletterForm[0].value;
  showToast(`Subscribed successfully: ${email}`);
  newsletterForm.reset();
});

// ============================
// LOGIN / REGISTER
// ============================
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = loginForm[0].value;
  const password = loginForm[1].value;
  if(email && password) showToast(`Welcome back, ${email}`);
  else showToast("Please fill all fields!");
  loginForm.reset();
});

registerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = registerForm[0].value;
  const email = registerForm[1].value;
  const password = registerForm[2].value;
  if(name && email && password) showToast(`Registered successfully: ${name}`);
  else showToast("Please fill all fields!");
  registerForm.reset();
});

// ============================
// MODAL FOR ITEM VIEW
// ============================
const modal = document.createElement('div');
modal.className = 'modal';
modal.innerHTML = `<div class="modal-content"><span class="close">&times;</span><div id="modal-body"></div></div>`;
document.body.appendChild(modal);

function openModal({name, price, image, desc}) {
  const body = document.getElementById('modal-body');
  body.innerHTML = `
    <h2>${name}</h2>
    <img src="${image}" style="width:100%;max-height:300px;object-fit:cover;border-radius:10px;margin:10px 0;">
    <p>${desc}</p>
    <p style="font-weight:bold;">R${price}</p>
  `;
  modal.style.display = 'flex';
}

modal.querySelector('.close').addEventListener('click', () => modal.style.display = 'none');
window.addEventListener('click', (e) => { if(e.target === modal) modal.style.display = 'none'; });

// ============================
// SMOOTH SCROLL FOR ANCHORS
// ============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target) target.scrollIntoView({behavior: 'smooth'});
  });
});