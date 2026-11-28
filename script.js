/* ==========================================================================
   AKELNY — Food Club · standalone front-end demo
   Sections:
     1. Data (starter catalog)
     2. State & storage
     3. Rendering (pages)
     4. Cart & checkout
     5. Admin
     6. Events
     7. Motion & interaction (tilt, cursor glow, reveal, fly-to-cart)
     8. Three.js / WebGL (hero burger + background particles + confetti)
   ========================================================================== */
"use strict";

/* ---------- 1. Data ---------- */
const money = n => "$" + Number(n || 0).toFixed(2);
const TAX_RATE = 0.08;
const STORAGE_PREFIX = "akelny_";

const starterRestaurants = [
  {id:"r1",name:"Akelny Burger Club",cuisine:"Burgers · American",description:"Smash burgers, loaded fries and creamy shakes.",image:"https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1000&q=85",active:true},
  {id:"r2",name:"Pasta Bella",cuisine:"Italian · Pasta",description:"Comforting pasta, baked classics and Italian desserts.",image:"https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1000&q=85",active:true},
  {id:"r3",name:"Sushi House",cuisine:"Japanese · Sushi",description:"Fresh sushi rolls, rice bowls and Japanese favorites.",image:"https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1000&q=85",active:true},
  {id:"r4",name:"Green Bowl",cuisine:"Healthy · Salads",description:"Colorful bowls, fresh salads and feel-good drinks.",image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=85",active:true}
];
const starterDishes = [
  ["r1","The Club Classic","Main Dishes",12.5,"Double smashed beef, aged cheddar, lettuce, pickles and Club sauce.","https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85"],
  ["r1","Smoky Business","Main Dishes",14.5,"Flame-grilled beef, smoked cheddar, crispy onions and smoky BBQ sauce.","https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=900&q=85"],
  ["r1","The Crispy Chick","Main Dishes",13,"Crispy chicken, tangy slaw, dill pickles and spicy honey mayo.","https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=85"],
  ["r1","Golden Hour Fries","Appetizers",4.5,"Golden skin-on fries with signature Club dip.","https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85"],
  ["r1","Strawberry Shake","Drinks",6.5,"Strawberry, vanilla ice cream and fresh milk.","https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=85"],
  ["r1","The Sweet Finish","Desserts",7,"Warm chocolate brownie with vanilla ice cream.","https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85"],
  ["r2","Truffle Alfredo","Main Dishes",15,"Creamy parmesan sauce, mushrooms and a hint of truffle.","https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=900&q=85"],
  ["r2","Classic Margherita","Main Dishes",11,"Tomato, mozzarella, basil and olive oil.","https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=85"],
  ["r2","Tiramisu Cup","Desserts",6,"Coffee-soaked layers with mascarpone cream.","https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=85"],
  ["r3","Salmon Roll","Main Dishes",13,"Salmon, avocado and cucumber with sesame.","https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=85"],
  ["r3","Crispy Shrimp Roll","Main Dishes",14,"Crunchy shrimp roll with creamy house sauce.","https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=900&q=85"],
  ["r3","Edamame","Appetizers",5,"Steamed edamame with sea salt.","https://images.unsplash.com/photo-1563897539633-7374c276c212?auto=format&fit=crop&w=900&q=85"],
  ["r4","Avocado Power Bowl","Main Dishes",12,"Avocado, quinoa, greens and roasted vegetables.","https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85"],
  ["r4","Berry Yogurt Cup","Desserts",6,"Greek yogurt, berries, granola and honey.","https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85"],
  ["r4","Fresh Citrus Juice","Drinks",4.5,"Fresh orange and citrus juice.","https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=900&q=85"]
].map((d,i)=>({id:"d"+(i+1),restaurantId:d[0],name:d[1],category:d[2],price:d[3],description:d[4],image:d[5],available:true}));

const extraRestaurants = [
  {id:"r5",name:"McDonald's",cuisine:"Burgers · Fast food",description:"Classic burgers, crispy fries and familiar favorites.",image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=85",active:true},
  {id:"r6",name:"KFC",cuisine:"Fried chicken · Comfort food",description:"Crunchy chicken, tenders, wraps and shareable sides.",image:"https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=1000&q=85",active:true},
  {id:"r7",name:"Domino's Pizza",cuisine:"Pizza · Italian-American",description:"Cheesy pizzas, oven-baked sides and sweet bites.",image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1000&q=85",active:true},
  {id:"r8",name:"Starbucks",cuisine:"Coffee · Bakery",description:"Coffeehouse drinks, iced refreshers and bakery treats.",image:"https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=85",active:true},
  {id:"r9",name:"Pizza Hut",cuisine:"Pizza · Family favorites",description:"Pan pizzas, pasta, wings and sides for sharing.",image:"https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=1000&q=85",active:true},
  {id:"r10",name:"Burger King",cuisine:"Flame-grilled burgers",description:"Flame-grilled classics, onion rings and cool drinks.",image:"https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=1000&q=85",active:true},
  {id:"r11",name:"Subway",cuisine:"Sandwiches · Fresh",description:"Build-your-own subs, salads and freshly baked cookies.",image:"https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=1000&q=85",active:true},
  {id:"r12",name:"Dunkin'",cuisine:"Coffee · Donuts",description:"Iced coffee, espresso drinks, donuts and breakfast bites.",image:"https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1000&q=85",active:true}
];
const extraDishRows = [
 ["r5","Big Mac Style Burger","Main Dishes",11.5,"Two beef patties, cheese, lettuce, pickles and tangy sauce.","https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85"],
 ["r5","Chicken Burger","Main Dishes",9.5,"Crispy chicken fillet with lettuce and creamy sauce.","https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=85"],
 ["r5","Chicken Nuggets","Appetizers",6,"Golden bite-size chicken pieces with dipping sauce.","https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=85"],
 ["r5","Apple Pie","Desserts",3.5,"Warm apple filling wrapped in crisp pastry.","https://images.unsplash.com/photo-1568571780765-9276ac8b75a3?auto=format&fit=crop&w=900&q=85"],
 ["r5","Vanilla Milkshake","Drinks",5,"Chilled vanilla shake topped with a creamy finish.","https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=85"],
 ["r6","Original Chicken Bucket","Main Dishes",18,"A shareable mix of crispy chicken pieces.","https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=900&q=85"],
 ["r6","Hot Wings","Appetizers",8,"Crispy wings tossed in a gently spicy glaze.","https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=900&q=85"],
 ["r6","Popcorn Chicken","Appetizers",7,"Bite-size crispy chicken with a peppery crunch.","https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=85"],
 ["r6","Coleslaw","Appetizers",3,"Creamy cabbage slaw with a fresh crunch.","https://images.unsplash.com/photo-1625938145744-e380515399bf?auto=format&fit=crop&w=900&q=85"],
 ["r6","Chocolate Sundae","Desserts",4,"Soft-serve dessert with chocolate sauce.","https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=85"],
 ["r6","Iced Lemon Drink","Drinks",3,"Cold citrus drink served over ice.","https://images.unsplash.com/photo-1513558161293-cg3f0f5b4f8b?auto=format&fit=crop&w=900&q=85"],
 ["r7","Pepperoni Pizza","Main Dishes",14,"Mozzarella, tomato sauce and pepperoni.","https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=900&q=85"],
 ["r7","Four Cheese Pizza","Main Dishes",15,"A rich blend of four cheeses on a crisp base.","https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=900&q=85"],
 ["r7","Garlic Bread","Appetizers",5,"Toasted bread with garlic butter and herbs.","https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=900&q=85"],
 ["r7","Chicken Wings","Appetizers",8,"Oven-baked wings with a smoky glaze.","https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=900&q=85"],
 ["r7","Choco Lava Cake","Desserts",5,"Warm chocolate cake with a soft center.","https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85"],
 ["r7","Pepsi","Drinks",2.5,"Chilled cola served cold.","https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=900&q=85"],
 ["r8","Iced Caramel Latte","Drinks",6.5,"Espresso, milk and caramel over ice.","https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85"],
 ["r8","Iced Matcha Latte","Drinks",7,"Smooth matcha with milk and ice.","https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=85"],
 ["r8","Cappuccino","Drinks",5.5,"Espresso topped with steamed milk foam.","https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=900&q=85"],
 ["r8","Blueberry Muffin","Desserts",4,"Soft muffin filled with blueberries.","https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=900&q=85"],
 ["r8","Chocolate Cookie","Desserts",3,"Freshly baked cookie with chocolate chunks.","https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=85"],
 ["r9","Classic Pan Pizza","Main Dishes",15,"Thick golden crust with tomato and mozzarella.","https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=900&q=85"],
 ["r9","BBQ Chicken Pizza","Main Dishes",16,"Chicken, barbecue sauce, onion and cheese.","https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=900&q=85"],
 ["r9","Cheesy Bites","Appetizers",6,"Warm dough bites with melted cheese.","https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=900&q=85"],
 ["r9","Cinnamon Sticks","Desserts",5,"Baked dough sticks dusted with cinnamon sugar.","https://images.unsplash.com/photo-1514516870926-206989a0b4e8?auto=format&fit=crop&w=900&q=85"],
 ["r9","Iced Tea","Drinks",3,"Refreshing chilled tea with lemon.","https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=85"],
 ["r10","Whopper Style Burger","Main Dishes",12,"Flame-grilled beef, tomato, lettuce and onion.","https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=900&q=85"],
 ["r10","Crispy Chicken Sandwich","Main Dishes",10,"Crispy chicken with lettuce and mayo.","https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=85"],
 ["r10","Onion Rings","Appetizers",4,"Golden battered onion rings.","https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=900&q=85"],
 ["r10","Loaded Fries","Appetizers",6,"Fries topped with cheese sauce and herbs.","https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85"],
 ["r10","Chocolate Shake","Drinks",5.5,"Chocolate milkshake with a creamy texture.","https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=85"],
 ["r11","Italian B.M.T. Style Sub","Main Dishes",10,"Layered deli-style sandwich with fresh vegetables.","https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=900&q=85"],
 ["r11","Chicken Teriyaki Sub","Main Dishes",11,"Chicken with sweet teriyaki-style sauce and greens.","https://images.unsplash.com/photo-1553909489-cd47e0ef937f?auto=format&fit=crop&w=900&q=85"],
 ["r11","Veggie Delite","Main Dishes",8,"Crunchy vegetables and your choice of dressing.","https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=85"],
 ["r11","Chocolate Chip Cookie","Desserts",2.5,"Soft cookie with chocolate chips.","https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=85"],
 ["r11","Lemonade","Drinks",3,"Fresh-tasting lemon drink served chilled.","https://images.unsplash.com/photo-1513558161293-cg3f0f5b4f8b?auto=format&fit=crop&w=900&q=85"],
 ["r12","Iced Original Coffee","Drinks",5,"Chilled coffee served over ice.","https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85"],
 ["r12","Caramel Latte","Drinks",6,"Espresso and steamed milk with caramel.","https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85"],
 ["r12","Glazed Donut","Desserts",2.5,"Classic soft donut with a sweet glaze.","https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=85"],
 ["r12","Chocolate Donut","Desserts",3,"Chocolate-coated donut with a soft center.","https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=85"],
 ["r12","Hash Browns","Appetizers",3,"Crispy golden potato bites.","https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=900&q=85"]
].map((d,i)=>({id:"extra"+(i+1),restaurantId:d[0],name:d[1],category:d[2],price:d[3],description:d[4],image:d[5],available:true}));

const CATEGORIES = ["Appetizers","Main Dishes","Desserts","Drinks"];

/* ---------- 2. State & storage ---------- */
function load(key, fallback){
  try{ const v = JSON.parse(localStorage.getItem(STORAGE_PREFIX + key)); return v ?? fallback; }
  catch{ return fallback; }
}
let restaurants = load("restaurants", starterRestaurants);
let dishes = load("dishes", starterDishes);
// Merge the expanded starter catalog into existing browser storage without overwriting admin edits.
for (const r of [...starterRestaurants, ...extraRestaurants]) if (!restaurants.some(x => x.id === r.id)) restaurants.push(r);
for (const d of [...starterDishes, ...extraDishRows]) if (!dishes.some(x => x.id === d.id)) dishes.push(d);
let orders = load("orders", []);
let cart = load("cart", {});
let selectedRestaurant = localStorage.getItem(STORAGE_PREFIX + "selectedRestaurant") || "r1";
let activeCategory = "All dishes";
let currentPage = "welcome";
let activeAdminTab = "orders";

const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

const save = () => {
  localStorage.setItem(STORAGE_PREFIX + "restaurants", JSON.stringify(restaurants));
  localStorage.setItem(STORAGE_PREFIX + "dishes", JSON.stringify(dishes));
  localStorage.setItem(STORAGE_PREFIX + "orders", JSON.stringify(orders));
  localStorage.setItem(STORAGE_PREFIX + "cart", JSON.stringify(cart));
  localStorage.setItem(STORAGE_PREFIX + "selectedRestaurant", selectedRestaurant);
};
const restaurant = id => restaurants.find(r => r.id === id);
const currentDishes = () => dishes.filter(d => d.restaurantId === selectedRestaurant);
const itemCount = () => Object.values(cart).reduce((a, b) => a + b, 0);
const cartRows = () => Object.entries(cart).map(([id, qty]) => ({dish: dishes.find(d => d.id === id), qty})).filter(x => x.dish);
const subtotal = () => cartRows().reduce((s, x) => s + x.dish.price * x.qty, 0);
const tax = () => subtotal() * TAX_RATE;
const total = () => subtotal() + tax();

/* ---------- 3. Rendering ---------- */
function toast(message){
  const el = $("#toast"); if (!el) return;
  el.textContent = message; el.classList.add("show");
  clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove("show"), 2400);
}

function updateCounts(){
  const n = itemCount();
  $("#cart-count").textContent = n;
  $("#cart-pill-count").textContent = n;
}

function showPage(page){
  if (page === "menu" && !restaurant(selectedRestaurant)) selectedRestaurant = restaurants[0]?.id || "";
  currentPage = page;
  document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));
  const target = $("#" + page + "-page");
  if (target){
    target.classList.remove("hidden", "page-enter");
    void target.offsetWidth; // restart the CSS entrance animation
    target.classList.add("page-enter");
  }
  document.querySelectorAll(".nav-link").forEach(b => b.classList.toggle("active", b.dataset.page === page));
  if (page === "welcome") animateHeroCounts();
  if (page === "restaurants") renderRestaurants();
  if (page === "menu") renderMenu();
  if (page === "list") renderList();
  if (page === "checkout") renderCheckout();
  if (page === "admin") renderAdmin();
  Akelny3D.setHeroActive(page === "welcome");
  window.scrollTo({top: 0, behavior: reduceMotion ? "auto" : "smooth"});
}

function renderRestaurants(){
  const list = restaurants.filter(r => r.active);
  $("#restaurant-grid").innerHTML = list.map((r, i) => {
    const count = dishes.filter(d => d.restaurantId === r.id && d.available).length;
    return `
    <article class="restaurant-card tilt" style="--i:${i}">
      <div class="card-media">
        <img src="${esc(r.image)}" alt="${esc(r.name)}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80'">
        <span class="card-badge">🍽 ${count} dishes</span>
      </div>
      <div class="restaurant-info"><span class="dish-category">${esc(r.cuisine)}</span><h2>${esc(r.name)}</h2><p>${esc(r.description)}</p><button class="primary-button" data-restaurant="${esc(r.id)}">View menu <span>→</span></button></div>
    </article>`;
  }).join("") || '<p class="muted">No restaurants are available right now.</p>';
}

function renderMenu(){
  const r = restaurant(selectedRestaurant);
  if (!r){ $("#menu-grid").innerHTML = "<p>No restaurant selected.</p>"; return; }
  $("#menu-restaurant-name").textContent = r.name.toUpperCase();
  $("#menu-restaurant-banner").innerHTML = `<div><span class="eyebrow gold">${esc(r.cuisine)}</span><h1>${esc(r.name)}</h1><p>${esc(r.description)}</p></div><div class="banner-media"><img src="${esc(r.image)}" alt="${esc(r.name)}"></div>`;
  const q = ($("#search")?.value || "").trim().toLowerCase(), sort = $("#sort")?.value || "default";
  let items = currentDishes().filter(d => d.available && (activeCategory === "All dishes" || d.category === activeCategory) && (d.name + " " + d.description).toLowerCase().includes(q));
  if (sort === "low") items.sort((a, b) => a.price - b.price);
  if (sort === "high") items.sort((a, b) => b.price - a.price);
  $("#dish-count").textContent = items.length + " dishes";
  $("#menu-grid").innerHTML = items.map((d, i) => `
    <article class="dish-card tilt" style="--i:${i}">
      <div class="dish-image"><img src="${esc(d.image)}" alt="${esc(d.name)}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80'"><span class="price-badge">${money(d.price)}</span></div>
      <div class="dish-content"><span class="dish-category">${esc(d.category)}</span><div class="dish-title-row"><h3>${esc(d.name)}</h3><span class="dish-price">${money(d.price)}</span></div>
      <p class="dish-description">${esc(d.description)}</p><button class="add-button" data-add="${esc(d.id)}">Add to list <b>＋</b></button></div>
    </article>`).join("") || '<p class="muted">No dishes found in this category.</p>';
  document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b.dataset.category === activeCategory));
  updateCounts();
}

/* ---------- 4. Cart & checkout ---------- */
function addToCart(id){
  const d = dishes.find(x => x.id === id); if (!d || !d.available) return;
  if (cartRows().length && cartRows().some(x => x.dish.restaurantId !== d.restaurantId)){
    toast("Your list can contain items from one restaurant at a time. Clear it to switch.");
    return;
  }
  cart[id] = (cart[id] || 0) + 1; save(); updateCounts();

  const button = document.querySelector(`[data-add="${CSS.escape(id)}"]`);
  if (button){
    const img = button.closest(".dish-card")?.querySelector(".dish-image img");
    flyToCart(img);
    button.classList.add("added"); button.innerHTML = "Added! <b>✓</b>";
    clearTimeout(button._reset);
    button._reset = setTimeout(() => { button.classList.remove("added"); button.innerHTML = "Add to list <b>＋</b>"; }, 1500);
  } else {
    bumpCart();
  }
  toast(`${d.name} added to your list`);
}

function setQty(id, delta){
  const n = (cart[id] || 0) + delta;
  if (n <= 0) delete cart[id]; else cart[id] = n;
  save(); updateCounts(); renderList();
}
function removeItem(id){ delete cart[id]; save(); updateCounts(); renderList(); }

function summaryHTML(action, label){
  return `<h2>Order summary</h2>
    <div class="summary-line"><span>Subtotal</span><strong>${money(subtotal())}</strong></div>
    <div class="summary-line"><span>Tax (8%)</span><strong>${money(tax())}</strong></div>
    <div class="summary-line summary-total"><span>Total</span><strong>${money(total())}</strong></div>
    <p class="summary-note">Final amount includes the estimated 8% tax. No online payment in this demo.</p>
    <button class="primary-button" data-summary-action="${action}">${label} <span>→</span></button>`;
}

function renderList(){
  const el = $("#list-layout"); const rows = cartRows();
  if (!rows.length){
    el.innerHTML = `<div class="empty-cart"><div class="empty-icon">🛒</div><h2>Your list is waiting for something delicious.</h2><p>Choose a restaurant and add a few favorites.</p><button class="primary-button" data-page="restaurants">Explore restaurants <span>→</span></button></div>`;
    return;
  }
  const r = restaurant(rows[0].dish.restaurantId);
  el.innerHTML = `<div class="cart-list"><div class="list-restaurant"><strong>${esc(r?.name || "Restaurant")}</strong><span>${rows.length} different items</span></div>${rows.map(({dish: d, qty}, i) => `
    <div class="cart-row" style="--i:${i}"><img class="cart-thumb" src="${esc(d.image)}" alt="${esc(d.name)}"><div><span class="dish-category">${esc(d.category)}</span><h3>${esc(d.name)}</h3><p>${money(d.price)} each</p></div><div class="cart-controls"><strong>${money(d.price * qty)}</strong><div class="qty-control"><button data-qty="${esc(d.id)}" data-change="-1" aria-label="Decrease">−</button><span>${qty}</span><button data-qty="${esc(d.id)}" data-change="1" aria-label="Increase">＋</button></div><button class="remove-button" data-remove="${esc(d.id)}">Remove</button></div></div>`).join("")}</div><aside class="summary-card">${summaryHTML("checkout", "Continue to checkout")}</aside>`;
}

function renderCheckout(){
  if (!itemCount()){ showPage("list"); return; }
  $("#checkout-summary").innerHTML = summaryHTML("submit", "Confirm order & get bill");
  $("#checkout-items").innerHTML = `<h2>Everything in your order</h2>${cartRows().map(({dish: d, qty}) => `<div class="checkout-item"><div class="checkout-product"><img src="${esc(d.image)}" alt=""><span>${esc(d.name)} <small>× ${qty} · ${esc(restaurant(d.restaurantId)?.name || "")}</small></span></div><strong>${money(d.price * qty)}</strong></div>`).join("")}`;
}

function placeOrder(event){
  event.preventDefault();
  const form = $("#checkout-form"); if (!form.reportValidity()) return;
  if (!itemCount()){ showPage("list"); return; }
  const val = id => $("#" + id).value.trim();
  const order = {
    id: Date.now(),
    name: val("customer-name"), phone: val("phone"),
    buildingNumber: val("building-number"), aptNumber: val("apt-number"),
    address: val("address"), city: val("city"), notes: val("delivery-notes"),
    method: $("#fulfilment").value,
    items: cartRows().map(({dish, qty}) => ({id: dish.id, name: dish.name, restaurant: restaurant(dish.restaurantId)?.name || "", price: dish.price, qty, image: dish.image})),
    subtotal: subtotal(), tax: tax(), total: total(),
    date: new Date().toLocaleString(), status: "Received"
  };
  orders.unshift(order); cart = {}; save(); updateCounts();
  $("#success-message").textContent = `Thanks, ${order.name}. Order #${String(order.id).slice(-6)} has been received.`;
  $("#success-bill").innerHTML = `<strong>Order #${String(order.id).slice(-6)}</strong><br>${esc(order.name)} · ${esc(order.phone)}<br>${esc(order.buildingNumber)}, Apt ${esc(order.aptNumber)}, ${esc(order.address)}, ${esc(order.city)}<hr>${order.items.map(i => `${esc(i.name)} × ${i.qty} — ${money(i.price * i.qty)}`).join("<br>")}<hr>Subtotal: ${money(order.subtotal)}<br>Tax (8%): ${money(order.tax)}<br><strong>Total: ${money(order.total)}</strong><br><small>${esc(order.method)} · Pay at restaurant / delivery</small>`;
  form.reset(); showPage("success");
  Akelny3D.burst(); // 3D confetti celebration
}

/* ---------- 5. Admin ---------- */
function renderAdmin(){
  $("#admin-stats").innerHTML = `
    <div class="stat-card tilt" style="--i:0"><span>Total orders</span><strong>${orders.length}</strong></div>
    <div class="stat-card tilt" style="--i:1"><span>Sales total</span><strong>${money(orders.reduce((s, o) => s + o.total, 0))}</strong></div>
    <div class="stat-card tilt" style="--i:2"><span>Restaurants / dishes</span><strong>${restaurants.length} / ${dishes.length}</strong></div>`;
  $("#admin-orders-panel").innerHTML = `<div class="panel-heading"><h2>Incoming orders</h2><span>${orders.length} TOTAL</span></div>` + (orders.length ? orders.map(o => `<div class="admin-order"><div class="order-main"><strong>#${String(o.id).slice(-6)} · ${esc(o.name)}</strong><small>${esc(o.method)} · ${esc(o.date)} · ${esc(o.phone)}</small><small>${esc(o.address)}, ${esc(o.city)} · Building ${esc(o.buildingNumber)} · Apt ${esc(o.aptNumber)}</small><small>${o.items.map(i => `${esc(i.name)} ×${i.qty}`).join(" · ")}</small></div><strong>${money(o.total)}</strong><select data-order-status="${o.id}" aria-label="Order status">${["Received","Preparing","On the way","Completed","Cancelled"].map(s => `<option ${o.status === s ? "selected" : ""}>${s}</option>`).join("")}</select></div>`).join("") : '<p class="muted">No orders yet.</p>');
  $("#admin-restaurants").innerHTML = restaurants.map(r => `<div class="admin-entity"><img src="${esc(r.image)}" alt=""><div class="entity-main"><strong>${esc(r.name)}</strong><small>${esc(r.cuisine)}</small></div><button data-edit-restaurant="${r.id}">Edit</button><button data-toggle-restaurant="${r.id}">${r.active ? "Pause" : "Activate"}</button><button class="danger" data-delete-restaurant="${r.id}">Delete</button></div>`).join("");
  $("#dish-restaurant").innerHTML = restaurants.map(r => `<option value="${r.id}">${esc(r.name)}</option>`).join("");
  $("#admin-menu").innerHTML = dishes.map(d => `<div class="admin-entity"><img src="${esc(d.image)}" alt=""><div class="entity-main"><strong>${esc(d.name)}</strong><small>${esc(restaurant(d.restaurantId)?.name || "Unknown")} · ${esc(d.category)} · ${money(d.price)} · ${d.available ? "Available" : "Hidden"}</small></div><button data-edit-dish="${d.id}">Edit</button><button data-toggle-dish="${d.id}">${d.available ? "Hide" : "Show"}</button><button class="danger" data-delete-dish="${d.id}">Delete</button></div>`).join("");
  document.querySelectorAll(".admin-tab").forEach(b => b.classList.toggle("active", b.dataset.adminTab === activeAdminTab));
  ["orders","restaurants","menu"].forEach(t => $("#admin-" + t + "-panel").classList.toggle("hidden", t !== activeAdminTab));
}

function saveRestaurant(event){
  event.preventDefault();
  const id = $("#restaurant-edit-id").value || "r" + Date.now();
  const old = restaurant(id);
  const obj = {id, name: $("#restaurant-name").value.trim(), cuisine: $("#restaurant-cuisine").value.trim(), image: $("#restaurant-image").value.trim(), description: $("#restaurant-description").value.trim(), active: old ? old.active : true};
  if (old) restaurants = restaurants.map(r => r.id === id ? obj : r); else restaurants.push(obj);
  event.target.reset(); $("#restaurant-edit-id").value = ""; save(); renderAdmin(); toast("Restaurant saved");
}

function saveDish(event){
  event.preventDefault();
  const id = $("#dish-edit-id").value || "d" + Date.now();
  const old = dishes.find(d => d.id === id);
  const obj = {id, restaurantId: $("#dish-restaurant").value, name: $("#dish-name").value.trim(), category: $("#dish-category").value, price: Number($("#dish-price").value), image: $("#dish-image").value.trim(), description: $("#dish-description").value.trim(), available: old ? old.available : true};
  if (old) dishes = dishes.map(d => d.id === id ? obj : d); else dishes.push(obj);
  event.target.reset(); $("#dish-edit-id").value = ""; save(); renderAdmin(); toast("Menu item saved");
}

function adminAction(target){
  const id = target.dataset.editRestaurant;
  if (id){
    const r = restaurant(id);
    $("#restaurant-edit-id").value = r.id; $("#restaurant-name").value = r.name; $("#restaurant-cuisine").value = r.cuisine;
    $("#restaurant-image").value = r.image; $("#restaurant-description").value = r.description;
    activeAdminTab = "restaurants"; renderAdmin(); return;
  }
  const did = target.dataset.editDish;
  if (did){
    const d = dishes.find(x => x.id === did);
    activeAdminTab = "menu"; renderAdmin(); // render first so the restaurant <select> has its options
    $("#dish-edit-id").value = d.id; $("#dish-restaurant").value = d.restaurantId; $("#dish-name").value = d.name;
    $("#dish-category").value = d.category; $("#dish-price").value = d.price; $("#dish-image").value = d.image; $("#dish-description").value = d.description;
    return;
  }
  if (target.dataset.toggleRestaurant){ const r = restaurant(target.dataset.toggleRestaurant); r.active = !r.active; save(); renderAdmin(); return; }
  if (target.dataset.deleteRestaurant){
    const rid = target.dataset.deleteRestaurant;
    if (confirm("Delete this restaurant and all its dishes?")){ restaurants = restaurants.filter(r => r.id !== rid); dishes = dishes.filter(d => d.restaurantId !== rid); save(); renderAdmin(); }
    return;
  }
  if (target.dataset.toggleDish){ const d = dishes.find(x => x.id === target.dataset.toggleDish); if (d) d.available = !d.available; save(); renderAdmin(); return; }
  if (target.dataset.deleteDish){
    if (confirm("Delete this menu item?")){ dishes = dishes.filter(d => d.id !== target.dataset.deleteDish); delete cart[target.dataset.deleteDish]; save(); renderAdmin(); updateCounts(); }
    return;
  }
}

/* ---------- 6. Events ---------- */
document.addEventListener("click", event => {
  const b = event.target.closest("button, a[data-page]"); if (!b) return;
  if (b.tagName === "A") event.preventDefault();
  if (b.dataset.page){ showPage(b.dataset.page); return; }
  if (b.dataset.restaurant){
    selectedRestaurant = b.dataset.restaurant;
    localStorage.setItem(STORAGE_PREFIX + "selectedRestaurant", selectedRestaurant);
    activeCategory = "All dishes"; if ($("#search")) $("#search").value = "";
    showPage("menu"); return;
  }
  if (b.dataset.add){ addToCart(b.dataset.add); return; }
  if (b.dataset.qty){ setQty(b.dataset.qty, Number(b.dataset.change)); return; }
  if (b.dataset.remove){ removeItem(b.dataset.remove); return; }
  if (b.dataset.summaryAction === "checkout"){ showPage("checkout"); return; }
  if (b.dataset.summaryAction === "submit"){ $("#checkout-form").requestSubmit(); return; }
  if (b.dataset.adminTab){ activeAdminTab = b.dataset.adminTab; renderAdmin(); return; }
  adminAction(b);
});
document.addEventListener("change", event => {
  if (event.target.matches("[data-order-status]")){
    const o = orders.find(x => String(x.id) === event.target.dataset.orderStatus);
    if (o){ o.status = event.target.value; save(); toast("Order status updated"); }
  }
});
document.querySelectorAll(".filter").forEach(b => b.addEventListener("click", () => { activeCategory = b.dataset.category; renderMenu(); }));
$("#search").addEventListener("input", renderMenu);
$("#sort").addEventListener("change", renderMenu);
$("#checkout-form").addEventListener("submit", placeOrder);
$("#restaurant-form").addEventListener("submit", saveRestaurant);
$("#dish-form").addEventListener("submit", saveDish);

/* ---------- 7. Motion & interaction ---------- */
function bumpCart(){
  const pill = $(".cart-pill"); if (!pill) return;
  pill.classList.remove("bump"); void pill.offsetWidth; pill.classList.add("bump");
}

// Clone the dish photo and arc it into the cart button.
function flyToCart(img){
  const target = $(".cart-pill");
  if (!img || !target || reduceMotion || !img.animate){ bumpCart(); return; }
  const a = img.getBoundingClientRect(), b = target.getBoundingClientRect();
  const clone = img.cloneNode();
  clone.className = "fly-clone"; clone.removeAttribute("loading");
  Object.assign(clone.style, {left: a.left + "px", top: a.top + "px", width: a.width + "px", height: a.height + "px"});
  document.body.appendChild(clone);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + b.height / 2 - (a.top + a.height / 2);
  clone.animate([
    {transform: "translate(0,0) scale(1) rotate(0deg)", opacity: 1},
    {transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 90}px) scale(.5) rotate(-14deg)`, opacity: 1, offset: 0.55},
    {transform: `translate(${dx}px, ${dy}px) scale(.06) rotate(25deg)`, opacity: 0.4}
  ], {duration: 850, easing: "cubic-bezier(.5,0,.3,1)"}).onfinish = () => { clone.remove(); bumpCart(); };
}

function animateCount(el, to){
  if (reduceMotion){ el.textContent = to; return; }
  const start = performance.now(), dur = 1300;
  const step = now => {
    const p = Math.min(1, (now - start) / dur), eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(to * eased);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function animateHeroCounts(){
  const values = {
    restaurants: restaurants.filter(r => r.active).length,
    dishes: dishes.filter(d => d.available).length,
    categories: CATEGORIES.length
  };
  document.querySelectorAll("[data-count]").forEach(el => animateCount(el, values[el.dataset.count] ?? 0));
}

function initMotion(){
  // Scroll progress bar + shrinking header
  const progress = $("#scroll-progress"), header = $(".site-header");
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    header.classList.toggle("scrolled", window.scrollY > 20);
  };
  window.addEventListener("scroll", onScroll, {passive: true}); onScroll();

  // Reveal static sections on scroll
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion){
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting){ e.target.classList.add("revealed"); io.unobserve(e.target); }
    }), {threshold: 0.15});
    reveals.forEach(el => io.observe(el));
  } else reveals.forEach(el => el.classList.add("revealed"));

  if (!finePointer || reduceMotion) return;

  // 3D tilt for any .tilt card (delegated, so newly rendered cards work too)
  let tilted = null;
  const resetTilt = el => { el.classList.remove("tilting"); el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); };
  document.addEventListener("pointermove", e => {
    const card = e.target.closest ? e.target.closest(".tilt") : null;
    if (tilted && tilted !== card) resetTilt(tilted);
    tilted = card;
    if (!card) return;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    card.classList.add("tilting");
    card.style.setProperty("--ry", ((px - 0.5) * 12).toFixed(2) + "deg");
    card.style.setProperty("--rx", ((0.5 - py) * 10).toFixed(2) + "deg");
    card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
    card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
  }, {passive: true});
  document.addEventListener("pointerleave", () => { if (tilted){ resetTilt(tilted); tilted = null; } });

  // Soft glow that follows the cursor
  const glow = $(".cursor-glow");
  let gx = innerWidth / 2, gy = innerHeight / 2, tx = gx, ty = gy;
  window.addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; glow.classList.add("on"); }, {passive: true});
  document.addEventListener("pointerleave", () => glow.classList.remove("on"));
  (function followGlow(){
    gx += (tx - gx) * 0.12; gy += (ty - gy) * 0.12;
    glow.style.transform = `translate(${gx}px, ${gy}px)`;
    requestAnimationFrame(followGlow);
  })();
}

/* ---------- 8. Three.js / WebGL ---------- */
const Akelny3D = (() => {
  const api = {burst(){}, setHeroActive(){}};
  const heroVisual = document.getElementById("hero-visual");
  if (!window.THREE){
    heroVisual?.classList.add("no-webgl");
    console.info("three.js not loaded — showing CSS fallback.");
    return api;
  }
  const T = window.THREE;
  const PALETTE = [0xff7a2f, 0xff3d81, 0xffd23f, 0x2ee6a8, 0x8b5cf6, 0x4cc9ff];
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const mat = (color, roughness = 0.6, extra = {}) => new T.MeshStandardMaterial({color, roughness, metalness: 0.05, ...extra});

  let hero = null, bg = null;
  try { hero = initHero(); } catch (err){ console.info("Hero WebGL unavailable:", err); heroVisual?.classList.add("no-webgl"); }
  try { bg = initBackground(); } catch (err){ console.info("Background WebGL unavailable:", err); }

  return {
    burst: n => bg && bg.burst(n),
    setHeroActive: on => hero && hero.setActive(on)
  };

  /* ---------- Procedural 3D food models ---------- */
  function makeBurger(){
    const group = new T.Group(), layers = [];
    const add = (obj, y, order) => { obj.position.y = y; obj.userData.baseY = y; obj.userData.order = order; group.add(obj); layers.push(obj); return obj; };

    // Bottom bun
    add(new T.Mesh(new T.CylinderGeometry(1.5, 1.38, 0.5, 48), mat(0xe0913f, 0.65)), -1.05, 0);

    // Patty with a slightly irregular, grilled surface
    const pattyGeo = new T.CylinderGeometry(1.62, 1.62, 0.44, 48, 3);
    const pp = pattyGeo.attributes.position;
    for (let i = 0; i < pp.count; i++){
      const x = pp.getX(i), y = pp.getY(i), z = pp.getZ(i);
      const n = 1 + 0.035 * Math.sin(x * 7 + z * 5) * Math.cos(z * 6 - x * 3);
      pp.setXYZ(i, x * n, y + 0.02 * Math.sin(x * 9) * Math.cos(z * 8), z * n);
    }
    pattyGeo.computeVertexNormals();
    add(new T.Mesh(pattyGeo, mat(0x6b3418, 0.95)), -0.56, 1);

    // Cheese slice with drooping corners
    const cheeseGeo = new T.BoxGeometry(3.3, 0.07, 3.3, 20, 1, 20);
    const cp = cheeseGeo.attributes.position;
    for (let i = 0; i < cp.count; i++){
      const x = cp.getX(i), z = cp.getZ(i), r = Math.hypot(x, z);
      if (r > 1.55) cp.setY(i, cp.getY(i) - (r - 1.55) * 0.6);
    }
    cheeseGeo.computeVertexNormals();
    const cheese = new T.Mesh(cheeseGeo, mat(0xffc21a, 0.4));
    cheese.rotation.y = Math.PI / 4 + 0.1;
    add(cheese, -0.3, 2);

    // Wavy lettuce
    const lettuceGeo = new T.CircleGeometry(1.85, 128);
    const lp = lettuceGeo.attributes.position;
    for (let i = 0; i < lp.count; i++){
      const x = lp.getX(i), y = lp.getY(i), r = Math.hypot(x, y), a = Math.atan2(y, x), k = r / 1.85;
      const grow = 1 + 0.05 * Math.sin(a * 9);
      lp.setXYZ(i, x * grow, y * grow, (Math.sin(a * 14) * 0.09 + Math.sin(a * 5) * 0.04) * k);
    }
    lettuceGeo.computeVertexNormals();
    const lettuce = new T.Mesh(lettuceGeo, mat(0x56d364, 0.55, {side: T.DoubleSide}));
    lettuce.rotation.x = -Math.PI / 2;
    add(lettuce, -0.2, 3);

    // Tomato slices
    const tomatoGeo = new T.CylinderGeometry(0.66, 0.66, 0.14, 36);
    const tomatoMat = mat(0xff3b30, 0.35);
    const tomatoes = new T.Group();
    [[-0.55, 0.25], [0.6, -0.3]].forEach(([x, z]) => { const t = new T.Mesh(tomatoGeo, tomatoMat); t.position.set(x, 0, z); tomatoes.add(t); });
    add(tomatoes, -0.08, 4);

    // Top bun (dome + base) with sesame seeds
    const top = new T.Group();
    const bunMat = mat(0xf0a046, 0.55);
    const dome = new T.Mesh(new T.SphereGeometry(1.58, 48, 32, 0, Math.PI * 2, 0, Math.PI / 2), bunMat);
    dome.scale.y = 0.72;
    const base = new T.Mesh(new T.CylinderGeometry(1.58, 1.55, 0.22, 48), bunMat);
    base.position.y = -0.11;
    top.add(dome, base);
    const seedGeo = new T.SphereGeometry(1, 8, 6), seedMat = mat(0xfff4dc, 0.5);
    for (let i = 0; i < 36; i++){
      const polar = rand(0.15, 1.25), az = rand(0, Math.PI * 2);
      const seed = new T.Mesh(seedGeo, seedMat);
      seed.position.set(Math.sin(polar) * Math.cos(az) * 1.6, Math.cos(polar) * 1.6 * 0.72, Math.sin(polar) * Math.sin(az) * 1.6);
      seed.scale.set(0.07, 0.04, 0.02);
      seed.lookAt(seed.position.clone().multiplyScalar(2));
      seed.rotateZ(rand(0, Math.PI));
      top.add(seed);
    }
    add(top, 0.12, 5);

    return {group, layers};
  }

  function makeDonut(){
    const g = new T.Group();
    g.add(new T.Mesh(new T.TorusGeometry(0.5, 0.24, 24, 56), mat(0xd99a55, 0.7)));
    const icing = new T.Mesh(new T.TorusGeometry(0.5, 0.25, 24, 56), mat(0xff5fa2, 0.3));
    icing.scale.set(1, 1, 0.65); icing.position.z = 0.07;
    g.add(icing);
    const sprinkleGeo = new T.CylinderGeometry(0.018, 0.018, 0.11, 6);
    for (let i = 0; i < 24; i++){
      const a = rand(0, Math.PI * 2), off = rand(-0.14, 0.14), rr = 0.5 + off;
      const s = new T.Mesh(sprinkleGeo, mat(pick(PALETTE), 0.4));
      s.position.set(Math.cos(a) * rr, Math.sin(a) * rr, 0.07 + 0.65 * Math.sqrt(Math.max(0, 0.0625 - off * off)) + 0.01);
      s.rotation.z = rand(0, Math.PI);
      g.add(s);
    }
    return g;
  }

  function makeFries(){
    const g = new T.Group();
    const box = new T.Mesh(new T.CylinderGeometry(0.46, 0.32, 0.7, 4, 1), mat(0xff3b3b, 0.45));
    box.rotation.y = Math.PI / 4;
    g.add(box);
    const fryGeo = new T.BoxGeometry(0.08, 0.75, 0.08), fryMat = mat(0xffd23f, 0.55);
    for (let i = 0; i < 9; i++){
      const f = new T.Mesh(fryGeo, fryMat);
      f.position.set((i % 3 - 1) * 0.15 + rand(-0.03, 0.03), 0.35 + rand(0, 0.15), (Math.floor(i / 3) - 1) * 0.13);
      f.rotation.set(rand(-0.2, 0.2), rand(0, 1), rand(-0.25, 0.25));
      g.add(f);
    }
    return g;
  }

  function makePizza(){
    const g = new T.Group();
    const shape = new T.Shape();
    shape.moveTo(0, -0.9); shape.lineTo(0.6, 0.5); shape.quadraticCurveTo(0, 0.68, -0.6, 0.5); shape.lineTo(0, -0.9);
    const geo = new T.ExtrudeGeometry(shape, {depth: 0.1, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2});
    g.add(new T.Mesh(geo, mat(0xffc94a, 0.5)));
    const crust = new T.Mesh(new T.CylinderGeometry(0.08, 0.08, 1.3, 12), mat(0xd98a3d, 0.7));
    crust.rotation.z = Math.PI / 2; crust.position.set(0, 0.56, 0.06);
    g.add(crust);
    const pepGeo = new T.CylinderGeometry(0.11, 0.11, 0.03, 20), pepMat = mat(0xd7263d, 0.5);
    [[0, -0.35], [-0.2, 0.25], [0.22, 0.12]].forEach(([x, y]) => {
      const p = new T.Mesh(pepGeo, pepMat); p.rotation.x = Math.PI / 2; p.position.set(x, y, 0.15); g.add(p);
    });
    return g;
  }

  function makeSoda(){
    const g = new T.Group();
    g.add(new T.Mesh(new T.CylinderGeometry(0.36, 0.27, 0.9, 32), mat(0xffffff, 0.4)));
    const band = new T.Mesh(new T.CylinderGeometry(0.345, 0.315, 0.3, 32), mat(0xff3d81, 0.35));
    band.position.y = 0.05; g.add(band);
    const lid = new T.Mesh(new T.CylinderGeometry(0.39, 0.39, 0.07, 32), mat(0xf2f2f2, 0.3));
    lid.position.y = 0.48; g.add(lid);
    const straw = new T.Mesh(new T.CylinderGeometry(0.035, 0.035, 0.8, 10), mat(0xffd23f, 0.4));
    straw.position.set(0.08, 0.8, 0); straw.rotation.z = -0.25; g.add(straw);
    return g;
  }

  function dotTexture(){
    const c = document.createElement("canvas"); c.width = c.height = 64;
    const ctx = c.getContext("2d"), grd = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, "rgba(255,255,255,1)"); grd.addColorStop(0.4, "rgba(255,255,255,.6)"); grd.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = grd; ctx.fillRect(0, 0, 64, 64);
    return new T.CanvasTexture(c);
  }

  function shadowTexture(){
    const c = document.createElement("canvas"); c.width = c.height = 128;
    const ctx = c.getContext("2d"), grd = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, "rgba(0,0,0,.55)"); grd.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grd; ctx.fillRect(0, 0, 128, 128);
    return new T.CanvasTexture(c);
  }

  /* ---------- Hero scene: interactive burger + floating food ---------- */
  function initHero(){
    const canvas = document.getElementById("hero-webgl");
    if (!canvas || !heroVisual) return null;
    const renderer = new T.WebGLRenderer({canvas, alpha: true, antialias: true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(40, 1, 0.1, 100);
    const BASE_Z = 9.5;
    camera.position.set(0, 0.4, BASE_Z);

    // Lights: warm key, colored rims for a vibrant look
    scene.add(new T.HemisphereLight(0xfff1e0, 0x2a1650, 0.75));
    const key = new T.DirectionalLight(0xffffff, 1.0); key.position.set(4, 6, 5); scene.add(key);
    const pink = new T.PointLight(0xff3d81, 1.6, 20); pink.position.set(-5, -1, 3); scene.add(pink);
    const orange = new T.PointLight(0xff7a2f, 1.3, 20); orange.position.set(5, -3, 2); scene.add(orange);
    const violet = new T.PointLight(0x8b5cf6, 1.5, 20); violet.position.set(0, 4, -4); scene.add(violet);

    const {group: burger, layers} = makeBurger();
    scene.add(burger);

    const shadow = new T.Mesh(new T.PlaneGeometry(4.4, 4.4), new T.MeshBasicMaterial({map: shadowTexture(), transparent: true, depthWrite: false}));
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = -1.75;
    scene.add(shadow);

    const floaters = [
      {mesh: makeDonut(), base: new T.Vector3(-3.1, 1.7, -1)},
      {mesh: makeFries(), base: new T.Vector3(3.0, 1.5, -0.8)},
      {mesh: makePizza(), base: new T.Vector3(-2.9, -1.6, 0.2)},
      {mesh: makeSoda(),  base: new T.Vector3(2.9, -1.5, 0.3)}
    ].map((f, i) => {
      f.mesh.position.copy(f.base);
      f.mesh.scale.setScalar(0.85);
      f.phase = i * 1.7; f.speed = rand(0.8, 1.3);
      f.spin = new T.Vector3(rand(-0.4, 0.4), rand(0.3, 0.8), rand(-0.3, 0.3));
      scene.add(f.mesh);
      return f;
    });

    // Sparkles orbiting the burger
    const sparkN = 70, sPos = new Float32Array(sparkN * 3), sCol = new Float32Array(sparkN * 3), col = new T.Color();
    for (let i = 0; i < sparkN; i++){
      const a = rand(0, Math.PI * 2), r = rand(2.2, 4.2);
      sPos.set([Math.cos(a) * r, rand(-2, 2.4), Math.sin(a) * r], i * 3);
      col.setHex(pick(PALETTE)); sCol.set([col.r, col.g, col.b], i * 3);
    }
    const sparkGeo = new T.BufferGeometry();
    sparkGeo.setAttribute("position", new T.BufferAttribute(sPos, 3));
    sparkGeo.setAttribute("color", new T.BufferAttribute(sCol, 3));
    const sparkles = new T.Points(sparkGeo, new T.PointsMaterial({size: 0.16, map: dotTexture(), vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending}));
    scene.add(sparkles);

    // Interaction state
    const s = {active: true, visible: true, hover: false, spread: 0, dragging: false, lastX: 0, downX: 0, vel: 0, rotY: -0.4, mx: 0, my: 0, squash: 0, t: 0};

    heroVisual.addEventListener("pointerenter", () => { s.hover = true; });
    heroVisual.addEventListener("pointerleave", () => { s.hover = false; s.dragging = false; s.mx = 0; s.my = 0; heroVisual.classList.remove("grabbing"); });
    heroVisual.addEventListener("pointermove", e => {
      const r = heroVisual.getBoundingClientRect();
      s.mx = ((e.clientX - r.left) / r.width) * 2 - 1;
      s.my = ((e.clientY - r.top) / r.height) * 2 - 1;
      if (s.dragging){ const dx = e.clientX - s.lastX; s.rotY += dx * 0.012; s.vel = dx * 0.012; s.lastX = e.clientX; }
    });
    heroVisual.addEventListener("pointerdown", e => {
      s.dragging = true; s.lastX = s.downX = e.clientX; heroVisual.classList.add("grabbing");
      if (e.pointerType === "touch") s.hover = true;
    });
    window.addEventListener("pointerup", e => {
      if (!s.dragging) return;
      s.dragging = false; heroVisual.classList.remove("grabbing");
      if (Math.abs(e.clientX - s.downX) < 5) s.squash = 1; // a tap/click → bounce
      if (e.pointerType === "touch") setTimeout(() => { s.hover = false; }, 1200);
      if (reduceMotion) renderOnce();
    });

    if ("IntersectionObserver" in window){
      new IntersectionObserver(([entry]) => { s.visible = entry.isIntersecting; schedule(); }).observe(heroVisual);
    }
    document.addEventListener("visibilitychange", () => schedule());

    const running = () => s.active && s.visible && !document.hidden && !reduceMotion;
    let raf = 0, last = 0;

    function resize(){
      const w = heroVisual.clientWidth, h = heroVisual.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = BASE_Z / Math.pow(Math.min(1, camera.aspect), 0.9);
      camera.updateProjectionMatrix();
      if (!running()) renderOnce();
    }
    if ("ResizeObserver" in window) new ResizeObserver(resize).observe(heroVisual);
    else window.addEventListener("resize", resize);
    resize();

    function update(dt){
      s.t += dt;
      const t = s.t;
      if (!s.dragging){ s.vel *= 0.94; s.rotY += s.vel + dt * 0.35; }
      burger.rotation.y = s.rotY;
      burger.rotation.x += ((s.my * 0.25 + 0.15) - burger.rotation.x) * 0.08;
      burger.rotation.z += ((-s.mx * 0.12) - burger.rotation.z) * 0.08;
      burger.position.y = Math.sin(t * 1.4) * 0.12;
      shadow.scale.setScalar(1 - Math.sin(t * 1.4) * 0.06);

      // Hover = exploded view: layers separate vertically
      s.spread += ((s.hover ? 1 : 0) - s.spread) * 0.08;
      layers.forEach(m => { m.position.y = m.userData.baseY + (m.userData.order - 2.5) * s.spread * 0.32; });

      // Click = squash & stretch bounce
      s.squash *= 0.9;
      const q = Math.sin(t * 28) * s.squash * 0.14;
      burger.scale.set(1 + q, 1 - q, 1 + q);

      floaters.forEach(f => {
        f.mesh.position.y = f.base.y + Math.sin(t * f.speed + f.phase) * 0.25;
        f.mesh.position.x = f.base.x + s.mx * -0.25;
        f.mesh.rotation.x += dt * f.spin.x;
        f.mesh.rotation.y += dt * f.spin.y;
        f.mesh.rotation.z += dt * f.spin.z;
      });
      sparkles.rotation.y = t * 0.12;

      camera.position.x += (s.mx * 0.6 - camera.position.x) * 0.05;
      camera.position.y += (0.4 - s.my * 0.4 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);
    }

    function renderOnce(){ update(0); renderer.render(scene, camera); }

    function tick(now){
      raf = 0;
      if (!running()) return;
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      update(dt);
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    }
    function schedule(){
      if (raf || !running()) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }

    renderOnce();
    schedule();
    return {
      setActive(on){ s.active = on; if (on){ resize(); schedule(); } }
    };
  }

  /* ---------- Background scene: particles, floating shapes, confetti ---------- */
  function initBackground(){
    const canvas = document.getElementById("bg-webgl");
    if (!canvas) return null;
    const renderer = new T.WebGLRenderer({canvas, alpha: true, antialias: false, powerPreference: "low-power"});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 12;

    scene.add(new T.AmbientLight(0xffffff, 0.55));
    const dl = new T.DirectionalLight(0xffffff, 0.9); dl.position.set(3, 5, 6); scene.add(dl);
    const pl = new T.PointLight(0xff3d81, 1.2, 40); pl.position.set(-8, -4, 4); scene.add(pl);

    // Glowing particle field
    const N = window.innerWidth < 700 ? 160 : 360;
    const pos = new Float32Array(N * 3), colors = new Float32Array(N * 3), c = new T.Color();
    for (let i = 0; i < N; i++){
      pos.set([rand(-18, 18), rand(-30, 30), rand(-10, 4)], i * 3);
      c.setHex(pick(PALETTE)); colors.set([c.r, c.g, c.b], i * 3);
    }
    const pGeo = new T.BufferGeometry();
    pGeo.setAttribute("position", new T.BufferAttribute(pos, 3));
    pGeo.setAttribute("color", new T.BufferAttribute(colors, 3));
    const points = new T.Points(pGeo, new T.PointsMaterial({size: 0.14, map: dotTexture(), vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false, blending: T.AdditiveBlending}));
    scene.add(points);

    // Floating low-poly shapes (some solid, some wireframe)
    const geos = [
      new T.IcosahedronGeometry(0.9, 0), new T.OctahedronGeometry(0.8, 0), new T.TorusGeometry(0.7, 0.25, 12, 32),
      new T.DodecahedronGeometry(0.75, 0), new T.TorusKnotGeometry(0.55, 0.18, 64, 10)
    ];
    const shapes = [];
    for (let i = 0; i < 9; i++){
      const color = PALETTE[i % PALETTE.length];
      const material = i % 2
        ? new T.MeshBasicMaterial({color, wireframe: true, transparent: true, opacity: 0.35})
        : new T.MeshStandardMaterial({color, roughness: 0.35, metalness: 0.2, flatShading: true, transparent: true, opacity: 0.7});
      const m = new T.Mesh(geos[i % geos.length], material);
      m.position.set(rand(-11, 11), rand(-14, 10), rand(-7, -2));
      m.userData = {baseY: m.position.y, phase: rand(0, 6), spin: new T.Vector3(rand(-0.4, 0.4), rand(-0.4, 0.4), 0)};
      scene.add(m); shapes.push(m);
    }

    // Confetti pieces (spawned by burst())
    const confGeo = new T.PlaneGeometry(0.16, 0.08);
    const confMats = PALETTE.map(color => new T.MeshBasicMaterial({color, side: T.DoubleSide}));
    let confetti = [];

    let px = 0, py = 0;
    window.addEventListener("pointermove", e => { px = e.clientX / window.innerWidth - 0.5; py = e.clientY / window.innerHeight - 0.5; }, {passive: true});
    window.addEventListener("resize", () => {
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      if (reduceMotion) renderer.render(scene, camera);
    });

    let raf = 0, last = performance.now(), t = 0;
    function tick(now){
      raf = 0;
      if (document.hidden) return;
      const dt = Math.min((now - last) / 1000, 0.05); last = now; t += dt;

      points.rotation.y += dt * 0.02;
      shapes.forEach(m => {
        m.rotation.x += dt * m.userData.spin.x;
        m.rotation.y += dt * m.userData.spin.y;
        m.position.y = m.userData.baseY + Math.sin(t * 0.6 + m.userData.phase) * 0.5;
      });
      camera.position.x += (px * 1.6 - camera.position.x) * 0.04;
      camera.position.y += ((-window.scrollY * 0.004 - py * 1.2) - camera.position.y) * 0.06;

      if (confetti.length){
        confetti = confetti.filter(p => {
          p.life -= dt;
          p.vel.y -= 9.8 * dt;
          p.vel.multiplyScalar(0.985);
          p.mesh.position.addScaledVector(p.vel, dt);
          p.mesh.rotation.x += p.spin.x * dt; p.mesh.rotation.y += p.spin.y * dt; p.mesh.rotation.z += p.spin.z * dt;
          if (p.life <= 0 || p.mesh.position.y < camera.position.y - 9){ scene.remove(p.mesh); return false; }
          return true;
        });
      }

      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    }
    const start = () => { if (!raf && !reduceMotion && !document.hidden){ last = performance.now(); raf = requestAnimationFrame(tick); } };
    document.addEventListener("visibilitychange", start);
    if (reduceMotion) renderer.render(scene, camera);
    start();

    return {
      burst(n = 170){
        if (reduceMotion) return;
        for (let i = 0; i < n; i++){
          const mesh = new T.Mesh(confGeo, confMats[i % confMats.length]);
          mesh.position.set(camera.position.x + rand(-2.5, 2.5), camera.position.y - 4 + rand(0, 1), 4);
          scene.add(mesh);
          confetti.push({
            mesh, life: rand(3, 4.5),
            vel: new T.Vector3(rand(-6, 6), rand(8, 14), rand(-2, 2)),
            spin: new T.Vector3(rand(-10, 10), rand(-10, 10), rand(-10, 10))
          });
        }
        start();
      }
    };
  }
})();

/* ---------- Boot ---------- */
initMotion();
updateCounts();
showPage("welcome");
