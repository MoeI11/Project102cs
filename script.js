/* BURGUR Food Club — standalone front-end demo */
"use strict";

const money = n => "$" + Number(n || 0).toFixed(2);
const TAX_RATE = 0.08;
const starterRestaurants = [
  {id:"r1",name:"BURGUR Burger Club",cuisine:"Burgers · American",description:"Smash burgers, loaded fries and creamy shakes.",image:"https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1000&q=85",active:true},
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

function load(key, fallback){try{const v=JSON.parse(localStorage.getItem("burgur_"+key));return v ?? fallback;}catch{return fallback;}}
let restaurants=load("restaurants",starterRestaurants);
let dishes=load("dishes",starterDishes);
// Merge the expanded starter catalog into existing browser storage without overwriting admin edits.
for (const r of [...starterRestaurants,...extraRestaurants]) if (!restaurants.some(x=>x.id===r.id)) restaurants.push(r);
for (const d of [...starterDishes,...extraDishRows]) if (!dishes.some(x=>x.id===d.id)) dishes.push(d);
let orders=load("orders",[]);
let cart=load("cart",{});
let selectedRestaurant=localStorage.getItem("burgur_selectedRestaurant") || "r1";
let activeCategory="All dishes";
let currentPage="welcome";
let activeAdminTab="orders";
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const save=()=>{localStorage.setItem("burgur_restaurants",JSON.stringify(restaurants));localStorage.setItem("burgur_dishes",JSON.stringify(dishes));localStorage.setItem("burgur_orders",JSON.stringify(orders));localStorage.setItem("burgur_cart",JSON.stringify(cart));localStorage.setItem("burgur_selectedRestaurant",selectedRestaurant);};
const restaurant=id=>restaurants.find(r=>r.id===id);
const currentDishes=()=>dishes.filter(d=>d.restaurantId===selectedRestaurant);
const itemCount=()=>Object.values(cart).reduce((a,b)=>a+b,0);
const cartRows=()=>Object.entries(cart).map(([id,qty])=>({dish:dishes.find(d=>d.id===id),qty})).filter(x=>x.dish);
const subtotal=()=>cartRows().reduce((s,x)=>s+x.dish.price*x.qty,0);
const tax=()=>subtotal()*TAX_RATE;
const total=()=>subtotal()+tax();

function toast(message){const el=$("#toast");if(!el)return;el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2400);}
function updateCounts(){const n=itemCount();$("#cart-count").textContent=n;$("#cart-pill-count").textContent=n;}
function showPage(page){
  if(page==="menu"&&!restaurant(selectedRestaurant)){selectedRestaurant=restaurants[0]?.id||"";}
  currentPage=page;document.querySelectorAll(".page").forEach(p=>p.classList.add("hidden"));
  const target=$("#"+page+"-page");if(target)target.classList.remove("hidden");
  document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
  if(page==="restaurants")renderRestaurants();
  if(page==="menu")renderMenu();
  if(page==="list")renderList();
  if(page==="checkout")renderCheckout();
  if(page==="admin")renderAdmin();
  window.scrollTo({top:0,behavior:"smooth"});
}
function renderRestaurants(){
  $("#restaurant-grid").innerHTML=restaurants.filter(r=>r.active).map(r=>`
    <article class="restaurant-card">
      <img src="${esc(r.image)}" alt="${esc(r.name)}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80'">
      <div class="restaurant-info"><span class="dish-category">${esc(r.cuisine)}</span><h2>${esc(r.name)}</h2><p>${esc(r.description)}</p><button class="primary-button" data-restaurant="${esc(r.id)}">View menu <span>→</span></button></div>
    </article>`).join("")||'<p class="muted">No restaurants are available right now.</p>';
}
function renderMenu(){
  const r=restaurant(selectedRestaurant);if(!r){$("#menu-grid").innerHTML="<p>No restaurant selected.</p>";return;}
  $("#menu-restaurant-name").textContent=r.name.toUpperCase();
  $("#menu-restaurant-banner").innerHTML=`<div><span class="eyebrow gold">${esc(r.cuisine)}</span><h1>${esc(r.name)}</h1><p>${esc(r.description)}</p></div><img src="${esc(r.image)}" alt="${esc(r.name)}">`;
  const q=($("#search")?.value||"").trim().toLowerCase(),sort=$("#sort")?.value||"default";
  let items=currentDishes().filter(d=>d.available&&(activeCategory==="All dishes"||d.category===activeCategory)&&(d.name+" "+d.description).toLowerCase().includes(q));
  if(sort==="low")items.sort((a,b)=>a.price-b.price);if(sort==="high")items.sort((a,b)=>b.price-a.price);
  $("#dish-count").textContent=items.length+" dishes";
  $("#menu-grid").innerHTML=items.map(d=>`
    <article class="dish-card">
      <div class="dish-image"><img src="${esc(d.image)}" alt="${esc(d.name)}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80'"></div>
      <div class="dish-content"><span class="dish-category">${esc(d.category)}</span><div class="dish-title-row"><h3>${esc(d.name)}</h3><span class="dish-price">${money(d.price)}</span></div>
      <p class="dish-description">${esc(d.description)}</p><button class="add-button" data-add="${esc(d.id)}">Add to list <b>＋</b></button></div>
    </article>`).join("")||'<p class="muted">No dishes found in this category.</p>';
  document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.category===activeCategory));
  updateCounts();
}
function addToCart(id){
  const d=dishes.find(x=>x.id===id);if(!d||!d.available)return;
  if(cartRows().length&&cartRows().some(x=>x.dish.restaurantId!==d.restaurantId)){toast("Your list can contain items from one restaurant at a time. Clear it to switch.");return;}
  cart[id]=(cart[id]||0)+1;save();updateCounts();renderMenu();
  const button=document.querySelector(`[data-add="${CSS.escape(id)}"]`);
  if(button){button.classList.add("added");button.innerHTML="Added! <b>✓</b>";}
  toast(`${d.name} added to your list`);
}
function setQty(id,delta){const n=(cart[id]||0)+delta;if(n<=0)delete cart[id];else cart[id]=n;save();updateCounts();renderList();}
function removeItem(id){delete cart[id];save();updateCounts();renderList();}
function summaryHTML(action,label){return `<h2>Order summary</h2><div class="summary-line"><span>Subtotal</span><strong>${money(subtotal())}</strong></div><div class="summary-line"><span>Tax (8%)</span><strong>${money(tax())}</strong></div><div class="summary-line summary-total"><span>Total</span><strong>${money(total())}</strong></div><p class="summary-note">Final amount includes the estimated 8% tax. No online payment in this demo.</p><button class="primary-button" data-summary-action="${action}">${label} →</button>`;}
function renderList(){
  const el=$("#list-layout");const rows=cartRows();
  if(!rows.length){el.innerHTML=`<div class="empty-cart"><div class="empty-icon">☰</div><h2>Your list is waiting for something delicious.</h2><p>Choose a restaurant and add a few favorites.</p><button class="primary-button" data-page="restaurants">Explore restaurants →</button></div>`;return;}
  const r=restaurant(rows[0].dish.restaurantId);
  el.innerHTML=`<div class="cart-list"><div class="list-restaurant"><strong>${esc(r?.name||"Restaurant")}</strong><span>${rows.length} different items</span></div>${rows.map(({dish:d,qty})=>`
    <div class="cart-row"><img class="cart-thumb" src="${esc(d.image)}" alt="${esc(d.name)}"><div><span class="dish-category">${esc(d.category)}</span><h3>${esc(d.name)}</h3><p>${money(d.price)} each</p></div><div class="cart-controls"><strong>${money(d.price*qty)}</strong><div class="qty-control"><button data-qty="${esc(d.id)}" data-change="-1" aria-label="Decrease">−</button><span>${qty}</span><button data-qty="${esc(d.id)}" data-change="1" aria-label="Increase">＋</button></div><button class="remove-button" data-remove="${esc(d.id)}">Remove</button></div></div>`).join("")}</div><aside class="summary-card">${summaryHTML("checkout","Continue to checkout")}</aside>`;
}
function renderCheckout(){
  if(!itemCount()){showPage("list");return;}
  $("#checkout-summary").innerHTML=summaryHTML("submit","Confirm order & get bill");
  $("#checkout-items").innerHTML=`<h2>Everything in your order</h2>${cartRows().map(({dish:d,qty})=>`<div class="checkout-item"><div class="checkout-product"><img src="${esc(d.image)}" alt=""><span>${esc(d.name)} <small>× ${qty} · ${esc(restaurant(d.restaurantId)?.name||"")}</small></span></div><strong>${money(d.price*qty)}</strong></div>`).join("")}`;
}
function placeOrder(event){
  event.preventDefault();const form=$("#checkout-form");if(!form.reportValidity())return;
  if(!itemCount()){showPage("list");return;}
  const val=id=>$("#"+id).value.trim();
  const order={id:Date.now(),name:val("customer-name"),phone:val("phone"),buildingNumber:val("building-number"),aptNumber:val("apt-number"),address:val("address"),city:val("city"),notes:val("delivery-notes"),method:$("#fulfilment").value,items:cartRows().map(({dish,qty})=>({id:dish.id,name:dish.name,restaurant:restaurant(dish.restaurantId)?.name||"",price:dish.price,qty,image:dish.image})),subtotal:subtotal(),tax:tax(),total:total(),date:new Date().toLocaleString(),status:"Received"};
  orders.unshift(order);cart={};save();updateCounts();
  $("#success-message").textContent=`Thanks, ${order.name}. Order #${String(order.id).slice(-6)} has been received.`;
  $("#success-bill").innerHTML=`<strong>Order #${String(order.id).slice(-6)}</strong><br>${esc(order.name)} · ${esc(order.phone)}<br>${esc(order.buildingNumber)}, Apt ${esc(order.aptNumber)}, ${esc(order.address)}, ${esc(order.city)}<hr>${order.items.map(i=>`${esc(i.name)} × ${i.qty} — ${money(i.price*i.qty)}`).join("<br>")}<hr>Subtotal: ${money(order.subtotal)}<br>Tax (8%): ${money(order.tax)}<br><strong>Total: ${money(order.total)}</strong><br><small>${esc(order.method)} · Pay at restaurant / delivery</small>`;
  form.reset();showPage("success");
}
function renderAdmin(){
  $("#admin-stats").innerHTML=`<div class="stat-card"><span>Total orders</span><strong>${orders.length}</strong></div><div class="stat-card"><span>Sales total</span><strong>${money(orders.reduce((s,o)=>s+o.total,0))}</strong></div><div class="stat-card"><span>Restaurants / dishes</span><strong>${restaurants.length} / ${dishes.length}</strong></div>`;
  $("#admin-orders-panel").innerHTML=`<div class="panel-heading"><h2>Incoming orders</h2><span>${orders.length} TOTAL</span></div>`+(orders.length?orders.map(o=>`<div class="admin-order"><div class="order-main"><strong>#${String(o.id).slice(-6)} · ${esc(o.name)}</strong><small>${esc(o.method)} · ${esc(o.date)} · ${esc(o.phone)}</small><small>${esc(o.address)}, ${esc(o.city)} · Building ${esc(o.buildingNumber)} · Apt ${esc(o.aptNumber)}</small><small>${o.items.map(i=>`${esc(i.name)} ×${i.qty}`).join(" · ")}</small></div><strong>${money(o.total)}</strong><select data-order-status="${o.id}" aria-label="Order status"><option ${o.status==="Received"?"selected":""}>Received</option><option ${o.status==="Preparing"?"selected":""}>Preparing</option><option ${o.status==="On the way"?"selected":""}>On the way</option><option ${o.status==="Completed"?"selected":""}>Completed</option><option ${o.status==="Cancelled"?"selected":""}>Cancelled</option></select></div>`).join(""):'<p class="muted">No orders yet.</p>');
  $("#admin-restaurants").innerHTML=restaurants.map(r=>`<div class="admin-entity"><img src="${esc(r.image)}" alt=""><div class="entity-main"><strong>${esc(r.name)}</strong><small>${esc(r.cuisine)}</small></div><button data-edit-restaurant="${r.id}">Edit</button><button data-toggle-restaurant="${r.id}">${r.active?"Pause":"Activate"}</button><button class="danger" data-delete-restaurant="${r.id}">Delete</button></div>`).join("");
  $("#dish-restaurant").innerHTML=restaurants.map(r=>`<option value="${r.id}">${esc(r.name)}</option>`).join("");
  $("#admin-menu").innerHTML=dishes.map(d=>`<div class="admin-entity"><img src="${esc(d.image)}" alt=""><div class="entity-main"><strong>${esc(d.name)}</strong><small>${esc(restaurant(d.restaurantId)?.name||"Unknown")} · ${esc(d.category)} · ${money(d.price)} · ${d.available?"Available":"Hidden"}</small></div><button data-edit-dish="${d.id}">Edit</button><button data-toggle-dish="${d.id}">${d.available?"Hide":"Show"}</button><button class="danger" data-delete-dish="${d.id}">Delete</button></div>`).join("");
  document.querySelectorAll(".admin-tab").forEach(b=>b.classList.toggle("active",b.dataset.adminTab===activeAdminTab));
  ["orders","restaurants","menu"].forEach(t=>$("#admin-"+t+"-panel").classList.toggle("hidden",t!==activeAdminTab));
}
function saveRestaurant(event){
  event.preventDefault();const id=$("#restaurant-edit-id").value||"r"+Date.now();
  const old=restaurant(id);const obj={id,name:$("#restaurant-name").value.trim(),cuisine:$("#restaurant-cuisine").value.trim(),image:$("#restaurant-image").value.trim(),description:$("#restaurant-description").value.trim(),active:old?old.active:true};
  if(old)restaurants=restaurants.map(r=>r.id===id?obj:r);else restaurants.push(obj);
  event.target.reset();$("#restaurant-edit-id").value="";save();renderAdmin();toast("Restaurant saved");
}
function saveDish(event){
  event.preventDefault();const id=$("#dish-edit-id").value||"d"+Date.now();const old=dishes.find(d=>d.id===id);
  const obj={id,restaurantId:$("#dish-restaurant").value,name:$("#dish-name").value.trim(),category:$("#dish-category").value,price:Number($("#dish-price").value),image:$("#dish-image").value.trim(),description:$("#dish-description").value.trim(),available:old?old.available:true};
  if(old)dishes=dishes.map(d=>d.id===id?obj:d);else dishes.push(obj);
  event.target.reset();$("#dish-edit-id").value="";save();renderAdmin();toast("Menu item saved");
}
function adminAction(target){
  const id=target.dataset.editRestaurant;if(id){const r=restaurant(id);$("#restaurant-edit-id").value=r.id;$("#restaurant-name").value=r.name;$("#restaurant-cuisine").value=r.cuisine;$("#restaurant-image").value=r.image;$("#restaurant-description").value=r.description;activeAdminTab="restaurants";renderAdmin();return;}
  const did=target.dataset.editDish;if(did){const d=dishes.find(x=>x.id===did);$("#dish-edit-id").value=d.id;$("#dish-restaurant").value=d.restaurantId;$("#dish-name").value=d.name;$("#dish-category").value=d.category;$("#dish-price").value=d.price;$("#dish-image").value=d.image;$("#dish-description").value=d.description;activeAdminTab="menu";renderAdmin();$("#dish-restaurant").value=d.restaurantId;return;}
  if(target.dataset.toggleRestaurant){const r=restaurant(target.dataset.toggleRestaurant);r.active=!r.active;save();renderAdmin();return;}
  if(target.dataset.deleteRestaurant){const rid=target.dataset.deleteRestaurant;if(confirm("Delete this restaurant and all its dishes?")){restaurants=restaurants.filter(r=>r.id!==rid);dishes=dishes.filter(d=>d.restaurantId!==rid);save();renderAdmin();}return;}
  if(target.dataset.toggleDish){const d=dishes.find(x=>x.id===target.dataset.toggleDish);if(d)d.available=!d.available;save();renderAdmin();return;}
  if(target.dataset.deleteDish){if(confirm("Delete this menu item?")){dishes=dishes.filter(d=>d.id!==target.dataset.deleteDish);delete cart[target.dataset.deleteDish];save();renderAdmin();updateCounts();}return;}
}
document.addEventListener("click",event=>{
  const b=event.target.closest("button");if(!b)return;
  if(b.dataset.page){showPage(b.dataset.page);return;}
  if(b.dataset.restaurant){selectedRestaurant=b.dataset.restaurant;localStorage.setItem("burgur_selectedRestaurant",selectedRestaurant);activeCategory="All dishes";if($("#search"))$("#search").value="";showPage("menu");return;}
  if(b.dataset.add){addToCart(b.dataset.add);return;}
  if(b.dataset.qty){setQty(b.dataset.qty,Number(b.dataset.change));return;}
  if(b.dataset.remove){removeItem(b.dataset.remove);return;}
  if(b.dataset.summaryAction==="checkout"){showPage("checkout");return;}
  if(b.dataset.summaryAction==="submit"){$("#checkout-form").requestSubmit();return;}
  if(b.dataset.adminTab){activeAdminTab=b.dataset.adminTab;renderAdmin();return;}
  adminAction(b);
});
document.addEventListener("change",event=>{
  if(event.target.matches("[data-order-status]")){const o=orders.find(x=>String(x.id)===event.target.dataset.orderStatus);if(o){o.status=event.target.value;save();toast("Order status updated");}}
});
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{activeCategory=b.dataset.category;renderMenu();}));
$("#search").addEventListener("input",renderMenu);$("#sort").addEventListener("change",renderMenu);
$("#checkout-form").addEventListener("submit",placeOrder);
$("#restaurant-form").addEventListener("submit",saveRestaurant);$("#dish-form").addEventListener("submit",saveDish);
function initMotion(){
  const progress=document.getElementById("scroll-progress");
  const updateProgress=()=>{if(!progress)return;const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.transform=`scaleX(${max>0?window.scrollY/max:0})`;};
  window.addEventListener("scroll",updateProgress,{passive:true});updateProgress();
  const reveal=()=>{document.querySelectorAll(".feature-grid article,.restaurant-card,.dish-card,.cart-list,.checkout-form,.summary-card,.success-card").forEach(el=>{el.classList.add("reveal");if(el.getBoundingClientRect().top<window.innerHeight*.92)el.classList.add("revealed");});};
  reveal();window.addEventListener("scroll",reveal,{passive:true});
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const canvas=document.getElementById("hero-webgl");
  if(!canvas||!window.THREE)return;
  try{
    const scene=new THREE.Scene();const camera=new THREE.PerspectiveCamera(42,1,.1,100);camera.position.z=8;
    const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6));
    const group=new THREE.Group();scene.add(group);
    const material=new THREE.MeshStandardMaterial({color:0xe5c77c,metalness:.35,roughness:.32,transparent:true,opacity:.72});
    for(let i=0;i<13;i++){const geometry=new THREE.IcosahedronGeometry(.18+(i%3)*.08,1);const mesh=new THREE.Mesh(geometry,material);mesh.position.set((Math.random()-.5)*7,(Math.random()-.5)*4,(Math.random()-.5)*2);group.add(mesh);}
    scene.add(new THREE.AmbientLight(0xffffff,1.4));const light=new THREE.PointLight(0xe8c77c,18);light.position.set(3,4,5);scene.add(light);
    const resize=()=>{const w=canvas.clientWidth||600,h=canvas.clientHeight||490;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};resize();window.addEventListener("resize",resize);
    let frame=0;const animate=()=>{frame++;group.rotation.y=frame*.0018;group.rotation.x=Math.sin(frame*.004)*.08;renderer.render(scene,camera);requestAnimationFrame(animate);};animate();
  }catch(error){console.info("WebGL enhancement unavailable; CSS layout remains active.",error);}
}
initMotion();updateCounts();showPage("welcome");
