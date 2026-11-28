// BURGUR Burger Club - JavaScript
// Keep this file in the same folder as index.html and style.css.

"use strict";

const dishes = [
  { id: 1, name: "The Club Classic", category: "Main Dishes", price: 12.50, tag: "The original", description: "Double smashed beef, aged cheddar, crisp lettuce, pickles, and our signature Club sauce on toasted brioche.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85", available: true },
  { id: 2, name: "Smoky Business", category: "Main Dishes", price: 14.50, tag: "Club favorite", description: "Flame-grilled beef, smoked cheddar, crispy onions, and smoky house barbecue sauce. Big on flavor.", image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=900&q=85", available: true },
  { id: 3, name: "The Crispy Chick", category: "Main Dishes", price: 13.00, tag: "A little heat", description: "Buttermilk-fried chicken, tangy slaw, dill pickles, and spicy honey mayo. Crunch in every bite.", image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=85", available: true },
  { id: 4, name: "Golden Hour Fries", category: "Appetizers", price: 4.50, tag: "", description: "Skin-on potatoes, double cooked until golden, tossed in sea salt. Served with our signature Club dip.", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85", available: true },
  { id: 5, name: "Strawberry Shake", category: "Drinks", price: 6.50, tag: "", description: "Real strawberries, creamy vanilla ice cream, and fresh milk. Finished with a cloud of whipped cream.", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=85", available: true },
  { id: 6, name: "The Sweet Finish", category: "Desserts", price: 7.00, tag: "", description: "A warm chocolate brownie with a soft center, vanilla ice cream, and just a little sea salt.", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85", available: true }
];

let cart = {};
let orders = [];
let activeCategory = "All dishes";
let currentPage = "welcome";
const TAX_RATE = 0.08;

const $ = (selector) => document.querySelector(selector);
const money = (amount) => "$" + Number(amount).toFixed(2);
const subtotal = () => Object.entries(cart).reduce((sum, [id, qty]) => {
  const item = dishes.find((dish) => dish.id === Number(id));
  return sum + (item ? item.price * qty : 0);
}, 0);
const itemCount = () => Object.values(cart).reduce((sum, qty) => sum + qty, 0);
const tax = () => subtotal() * TAX_RATE;
const total = () => subtotal() + tax();

function showPage(page) {
  const pageElement = document.getElementById(page + "-page");
  if (!pageElement) return;

  currentPage = page;
  document.querySelectorAll(".page").forEach((element) => element.classList.add("hidden"));
  pageElement.classList.remove("hidden");

  document.querySelectorAll(".nav-link").forEach((button) => {
    button.classList.toggle("active", button.dataset.page === page);
  });

  if (page === "menu") renderMenu();
  if (page === "cart") renderCart();
  if (page === "checkout") renderCheckout();
  if (page === "admin") renderAdmin();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateCartCount() {
  const countElement = $("#cart-count");
  if (countElement) countElement.textContent = itemCount();
}

function renderMenu() {
  const grid = $("#menu-grid");
  if (!grid) return;

  const query = ($("#search")?.value || "").trim().toLowerCase();
  const sort = $("#sort")?.value || "default";
  let visibleDishes = dishes.filter((dish) => {
    const matchesCategory = activeCategory === "All dishes" || dish.category === activeCategory;
    const matchesSearch = (dish.name + " " + dish.description).toLowerCase().includes(query);
    return dish.available && matchesCategory && matchesSearch;
  });

  if (sort === "low") visibleDishes.sort((a, b) => a.price - b.price);
  if (sort === "high") visibleDishes.sort((a, b) => b.price - a.price);

  const countElement = $("#dish-count");
  if (countElement) countElement.textContent = visibleDishes.length + " dishes";

  grid.innerHTML = visibleDishes.length ? visibleDishes.map((dish) => `
    <article class="dish-card">
      <div class="dish-image" style="background-image:url('${dish.image}')">
        ${dish.tag ? `<span class="dish-tag">${dish.tag}</span>` : ""}
      </div>
      <div class="dish-content">
        <span class="dish-category">${dish.category}</span>
        <div class="dish-title-row">
          <h3>${dish.name}</h3><span class="dish-price">${money(dish.price)}</span>
        </div>
        <p class="dish-description">${dish.description}</p>
        <button class="add-button" type="button" data-add="${dish.id}">Add to order &nbsp; +</button>
      </div>
    </article>
  `).join("") : `<p class="muted">No dishes found. Try another search or category.</p>`;

  updateCartCount();
}

function addToCart(id) {
  const dish = dishes.find((item) => item.id === Number(id));
  if (!dish || !dish.available) return;
  cart[id] = (cart[id] || 0) + 1;
  updateCartCount();
  if (currentPage === "cart") renderCart();
}

function changeQuantity(id, change) {
  const nextQuantity = (cart[id] || 0) + change;
  if (nextQuantity <= 0) delete cart[id];
  else cart[id] = nextQuantity;
  updateCartCount();
  renderCart();
}

function removeFromCart(id) {
  delete cart[id];
  updateCartCount();
  renderCart();
}

function summaryHTML(buttonText, action) {
  return `
    <h2>The good stuff.</h2>
    <div class="summary-line"><span>Subtotal</span><strong>${money(subtotal())}</strong></div>
    <div class="summary-line"><span>Sales tax (8%)</span><strong>${money(tax())}</strong></div>
    <div class="summary-line summary-total"><span>Total</span><strong>${money(total())}</strong></div>
    <p class="summary-note">Prices are in USD. Payment is made at the restaurant.</p>
    <button class="primary-button" type="button" data-summary-action="${action}">${buttonText} →</button>
    <p class="secure-note">♢ &nbsp; Secure order · Pay at restaurant</p>
  `;
}

function renderCart() {
  const layout = $("#cart-layout");
  if (!layout) return;

  if (!itemCount()) {
    layout.innerHTML = `
      <div class="empty-cart">
        <div style="font-size:30px">♧</div>
        <h2>A little empty. A lot of potential.</h2>
        <p>Your next favorite dish is waiting on the menu.</p>
        <button class="primary-button" style="max-width:220px" type="button" data-page="menu">Explore the menu →</button>
      </div>`;
    return;
  }

  const rows = Object.entries(cart).map(([id, qty]) => {
    const dish = dishes.find((item) => item.id === Number(id));
    if (!dish) return "";
    return `
      <div class="cart-row">
        <div class="cart-thumb" style="background-image:url('${dish.image}')"></div>
        <div>
          <span class="dish-category">${dish.category}</span>
          <h3>${dish.name}</h3><p>${money(dish.price)} each</p>
        </div>
        <div class="cart-controls">
          <strong>${money(dish.price * qty)}</strong>
          <div class="qty-control">
            <button type="button" data-qty="${id}" data-change="-1">−</button>
            <span>${qty}</span>
            <button type="button" data-qty="${id}" data-change="1">+</button>
          </div>
          <button class="remove-button" type="button" data-remove="${id}">Remove</button>
        </div>
      </div>`;
  }).join("");

  layout.innerHTML = `<div class="cart-list">${rows}</div>
    <aside class="summary-card">${summaryHTML("Checkout", "checkout")}</aside>`;
}

function renderCheckout() {
  if (!itemCount()) {
    showPage("cart");
    return;
  }

  const summary = $("#checkout-summary");
  const items = $("#checkout-items");
  if (summary) summary.innerHTML = summaryHTML("Place order & get bill", "submit");

  if (items) {
    items.innerHTML = Object.entries(cart).map(([id, qty]) => {
      const dish = dishes.find((item) => item.id === Number(id));
      return dish ? `<div class="checkout-item"><span>${dish.name} × ${qty}</span><strong>${money(dish.price * qty)}</strong></div>` : "";
    }).join("");
  }
}

function placeOrder(event) {
  event.preventDefault();

  const nameInput = $("#customer-name");
  const methodInput = $("#fulfilment");
  const error = $("#form-error");
  const name = nameInput ? nameInput.value.trim() : "";

  if (!name) {
    if (error) error.textContent = "Please enter your name.";
    if (nameInput) nameInput.focus();
    return;
  }
  if (!itemCount()) {
    showPage("cart");
    return;
  }

  const orderSubtotal = subtotal();
  const orderTax = tax();
  const orderTotal = total();
  const order = {
    id: 1001 + orders.length,
    name,
    method: methodInput ? methodInput.value : "Pickup",
    items: { ...cart },
    subtotal: orderSubtotal,
    tax: orderTax,
    total: orderTotal,
    date: new Date().toLocaleString(),
    status: "Received"
  };
  orders.unshift(order);

  const successMessage = $("#success-message");
  const successBill = $("#success-bill");
  if (successMessage) successMessage.textContent = `Thanks, ${name}! Your ${order.method.toLowerCase()} order has been received.`;
  if (successBill) {
    const itemLines = Object.entries(order.items).map(([id, qty]) => {
      const dish = dishes.find((item) => item.id === Number(id));
      return dish ? `${dish.name} × ${qty}` : "";
    }).filter(Boolean).join("<br>");
    successBill.innerHTML = `<strong>Order #${order.id}</strong><br><br>${itemLines}<hr>
      Subtotal: ${money(order.subtotal)}<br>Tax (8%): ${money(order.tax)}<br>
      <strong>Total: ${money(order.total)}</strong><br><small>Payment at restaurant</small>`;
  }

  cart = {};
  updateCartCount();
  showPage("success");
}

function renderAdmin() {
  const stats = $("#admin-stats");
  const orderList = $("#admin-orders");
  const menuList = $("#admin-menu");
  const sales = orders.reduce((sum, order) => sum + order.total, 0);

  if (stats) {
    stats.innerHTML = `
      <div class="stat-card"><span>Orders today</span><strong>${orders.length}</strong></div>
      <div class="stat-card"><span>Total sales</span><strong>${money(sales)}</strong></div>
      <div class="stat-card"><span>Menu items</span><strong>${dishes.filter((dish) => dish.available).length}</strong></div>`;
  }

  if (orderList) {
    orderList.innerHTML = orders.length ? orders.map((order) => `
      <div class="admin-order">
        <div><strong>#${order.id} · ${order.name}</strong><br><small>${order.method} · ${order.date}</small></div>
        <strong>${money(order.total)}</strong><span class="status">${order.status}</span>
      </div>`).join("") : `<p class="muted">No orders yet. New customer orders will appear here.</p>`;
  }

  if (menuList) {
    menuList.innerHTML = dishes.map((dish) => `
      <div class="admin-dish">
        <div><strong>${dish.name}</strong><br><small>${money(dish.price)} · ${dish.category}</small></div>
        <button type="button" data-toggle-dish="${dish.id}">${dish.available ? "Mark unavailable" : "Make available"}</button>
      </div>`).join("");
  }
}

function toggleDish(id) {
  const dish = dishes.find((item) => item.id === Number(id));
  if (!dish) return;
  dish.available = !dish.available;
  renderAdmin();
}

// One delegated click handler handles navigation, menu buttons, cart controls and summaries.
document.addEventListener("click", (event) => {
  const target = event.target.closest("button");
  if (!target) return;

  if (target.dataset.page) {
    showPage(target.dataset.page);
    return;
  }
  if (target.dataset.add) {
    addToCart(target.dataset.add);
    return;
  }
  if (target.dataset.qty) {
    changeQuantity(target.dataset.qty, Number(target.dataset.change));
    return;
  }
  if (target.dataset.remove) {
    removeFromCart(target.dataset.remove);
    return;
  }
  if (target.dataset.summaryAction === "checkout") {
    showPage("checkout");
    return;
  }
  if (target.dataset.summaryAction === "submit") {
    const form = $("#checkout-form");
    if (form && typeof form.requestSubmit === "function") form.requestSubmit();
    else if (form) form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    return;
  }
  if (target.dataset.toggleDish) toggleDish(target.dataset.toggleDish);
});

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category || "All dishes";
    document.querySelectorAll(".filter").forEach((filter) => filter.classList.toggle("active", filter === button));
    renderMenu();
  });
});

const searchInput = $("#search");
if (searchInput) searchInput.addEventListener("input", renderMenu);

const sortSelect = $("#sort");
if (sortSelect) sortSelect.addEventListener("change", renderMenu);

const checkoutForm = $("#checkout-form");
if (checkoutForm) checkoutForm.addEventListener("submit", placeOrder);

// Start on the welcome screen.
updateCartCount();
showPage("welcome");

