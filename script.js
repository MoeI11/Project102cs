/* ==========================================================================
   AKELNY — Food Delivery · standalone front-end demo
   Layout & features inspired by Talabat / DoorDash.
   Sections:
     1. Data (starter catalog)
     2. Catalog config (cuisines, add-ons, offers, promo codes)
     3. State & storage
     4. Helpers (restaurant meta, pricing, totals)
     5. Rendering: home, restaurants, menu, item modal, cart, checkout
     6. Tracking, orders, account, addresses
     7. Admin
     8. Events
     9. Motion & interaction (tilt, cursor glow, reveal, fly-to-cart)
    10. Three.js / WebGL (hero burger, background particles, confetti)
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


/* ---------- 2. Catalog config ---------- */
const CATEGORIES = ["Appetizers", "Main Dishes", "Desserts", "Drinks"];

const CUISINES = [
  {name: "Burgers",    emoji: "🍔", match: /burger/},
  {name: "Pizza",      emoji: "🍕", match: /pizza/},
  {name: "Chicken",    emoji: "🍗", match: /chicken/},
  {name: "Coffee",     emoji: "☕", match: /coffee|espresso/},
  {name: "Sushi",      emoji: "🍣", match: /sushi|japanese/},
  {name: "Pasta",      emoji: "🍝", match: /pasta|italian/},
  {name: "Healthy",    emoji: "🥗", match: /healthy|salad|bowl/},
  {name: "Sandwiches", emoji: "🥪", match: /sandwich|\bsubs?\b/},
  {name: "Desserts",   emoji: "🍩", match: /donut|dessert|bakery|sweet/}
];

const SIZES = [{id: "regular", label: "Regular", price: 0}, {id: "large", label: "Large", price: 2}];
const ADDONS = {
  "Main Dishes": [{id: "cheese", label: "Extra cheese", price: 1}, {id: "protein", label: "Double protein", price: 3}, {id: "spicy", label: "Make it spicy", price: 0}, {id: "side", label: "Fries on the side", price: 2.5}],
  "Appetizers":  [{id: "dip", label: "Extra dip", price: 0.75}, {id: "cheese", label: "Cheese sauce", price: 1}, {id: "spicy", label: "Spicy seasoning", price: 0}],
  "Desserts":    [{id: "scoop", label: "Extra ice-cream scoop", price: 1.5}, {id: "choc", label: "Chocolate drizzle", price: 0.5}, {id: "nuts", label: "Crushed nuts", price: 0.75}],
  "Drinks":      [{id: "shot", label: "Extra shot", price: 0.8}, {id: "oat", label: "Oat milk", price: 0.6}, {id: "syrup", label: "Vanilla syrup", price: 0.5}, {id: "noice", label: "No ice", price: 0}]
};

// Restaurant offers (shown on cards, applied automatically at checkout)
const PROMOS = {
  freedel: {type: "freedel", label: "Free delivery"},
  pct10:   {type: "pct", value: 10, label: "10% off your order"},
  pct20:   {type: "pct", value: 20, label: "20% off your order"}
};

// Promo codes typed at checkout
const PROMO_CODES = {
  AKELNY20: {label: "20% off (max $8)", calc: sub => Math.min(sub * 0.2, 8)},
  WELCOME5: {label: "$5 off orders over $20", min: 20, calc: () => 5},
  FREEDEL:  {label: "Free delivery", freeDelivery: true, calc: () => 0}
};

const PROMO_SLIDES = [
  {eyebrow: "LIMITED OFFER", title: "20% off your order", text: "Use this code at checkout. Maximum discount $8.", code: "AKELNY20", emoji: "🍔"},
  {eyebrow: "FREE DELIVERY", title: "Delivery's on us", text: "Free delivery on any order with this code.", code: "FREEDEL", emoji: "🛵"},
  {eyebrow: "AKELNY PRO", title: "Free delivery, every time", text: "Join Akelny Pro (demo) and skip delivery fees on every order.", page: "account", emoji: "👑"},
  {eyebrow: "NEW HERE?", title: "$5 off orders over $20", text: "A little welcome gift for your first order.", code: "WELCOME5", emoji: "🎁"}
];

const FLOW = ["Received", "Preparing", "On the way", "Completed"];
const STAGE_SECONDS = [0, 15, 40, 85]; // demo speed: an order is "delivered" ~85s after placing it

/* ---------- 3. State & storage ---------- */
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
let favorites = load("favorites", []);
let addresses = load("addresses", []);
let selectedAddressId = load("selectedAddress", null);
let profile = load("profile", {name: "", phone: "", pro: false});
let mode = load("mode", "Delivery");
let appliedPromo = load("promo", null);
let tip = load("tip", 1);
let selectedRestaurant = localStorage.getItem(STORAGE_PREFIX + "selectedRestaurant") || "r1";

// Cart = { restaurantId, lines: [{key, dishId, qty, size, addons, note}] }
let cart = load("cart", null);
if (!cart || !Array.isArray(cart.lines)){
  // migrate the old {dishId: qty} format
  const old = cart && typeof cart === "object" ? cart : {};
  const lines = Object.entries(old).filter(([, v]) => typeof v === "number")
    .map(([dishId, qty]) => ({key: lineKey(dishId, "regular", [], ""), dishId, qty, size: "regular", addons: [], note: ""}));
  cart = {restaurantId: lines.length ? (dishes.find(d => d.id === lines[0].dishId)?.restaurantId || null) : null, lines};
}

let currentPage = "welcome";
let currentPreset = "all";
let activeAdminTab = "orders";
let ordersTab = "active";
let trackingOrderId = null;
let trackTimer = null;
let itemState = null;
let rFilters = freshFilters();

function freshFilters(){ return {q: "", cuisine: "All", sort: "recommended", offers: false, freeDel: false, rating4: false, fast: false, favorites: false}; }

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

function save(){
  const data = {restaurants, dishes, orders, cart, favorites, addresses, selectedAddress: selectedAddressId, profile, mode, promo: appliedPromo, tip};
  for (const [k, v] of Object.entries(data)) localStorage.setItem(STORAGE_PREFIX + k, JSON.stringify(v));
  localStorage.setItem(STORAGE_PREFIX + "selectedRestaurant", selectedRestaurant);
}

/* ---------- 4. Helpers ---------- */
const restaurant = id => restaurants.find(r => r.id === id);
const dish = id => dishes.find(d => d.id === id);
const currentDishes = () => dishes.filter(d => d.restaurantId === selectedRestaurant);
const activeRestaurants = () => restaurants.filter(r => r.active);
const num = v => (v === "" || v == null || isNaN(Number(v))) ? null : Number(v);
const initials = name => String(name).replace(/[^A-Za-z\s]/g, "").split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join("") || "A";

function hash(s){ let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; }

// Sample delivery data per restaurant (deterministic, overridable from Admin)
function meta(r){
  const h = hash(r.id);
  const autoPromo = ["pct20", "freedel", null, "pct10", null, null][h % 6];
  const promoKey = (r.promo === undefined || r.promo === "auto") ? autoPromo : (r.promo === "none" ? null : r.promo);
  const baseRating = 4.1 + (h % 9) / 10, baseCount = 80 + (h % 900);
  const rated = orders.filter(o => o.restaurantId === r.id && o.rating);
  const rating = (baseRating * baseCount + rated.reduce((s, o) => s + o.rating, 0)) / (baseCount + rated.length);
  const eta = num(r.eta) ?? 15 + (h % 6) * 5;
  return {
    rating, ratingCount: baseCount + rated.length,
    eta, etaLabel: `${eta}–${eta + 10} min`,
    fee: num(r.deliveryFee) ?? [0.99, 1.49, 1.99, 2.49, 0][h % 5],
    minOrder: num(r.minOrder) ?? [5, 8, 10, 12][h % 4],
    distance: 0.6 + (h % 45) / 10,
    promo: promoKey ? PROMOS[promoKey] : null
  };
}

function effectiveFee(r){
  const m = meta(r);
  if (mode === "Pickup" || profile.pro || m.promo?.type === "freedel") return 0;
  return m.fee;
}
function feeText(r){
  if (mode === "Pickup") return "🛍️ Pickup";
  const f = effectiveFee(r);
  return f ? `🛵 ${money(f)}` : `<span class="free">🛵 Free delivery</span>`;
}
const matchesCuisine = (r, name) => {
  if (name === "All") return true;
  const c = CUISINES.find(x => x.name === name);
  return !c || c.match.test((r.cuisine + " " + r.name + " " + r.description).toLowerCase());
};

function lineKey(dishId, size, addons, note){ return [dishId, size, [...addons].sort().join(","), note.trim().toLowerCase()].join("|"); }
function addonList(d){ return ADDONS[d.category] || []; }
function unitPrice(line, d){
  const sz = SIZES.find(s => s.id === line.size)?.price || 0;
  const adds = (line.addons || []).reduce((s, id) => s + (addonList(d).find(a => a.id === id)?.price || 0), 0);
  return d.price + sz + adds;
}
function optionsLabel(line, d){
  const parts = [];
  if (line.size === "large") parts.push("Large");
  (line.addons || []).forEach(id => { const a = addonList(d).find(x => x.id === id); if (a) parts.push(a.label); });
  if (line.note) parts.push(`“${line.note}”`);
  return parts.join(" · ");
}

const cartRows = () => cart.lines.map(line => {
  const d = dish(line.dishId);
  return d ? {line, dish: d, qty: line.qty, unit: unitPrice(line, d), total: unitPrice(line, d) * line.qty} : null;
}).filter(Boolean);
const itemCount = () => cart.lines.reduce((a, l) => a + l.qty, 0);

function totals(){
  const rows = cartRows();
  const sub = rows.reduce((s, x) => s + x.total, 0);
  const r = restaurant(cart.restaurantId), m = r ? meta(r) : null;
  const pickup = mode === "Pickup";
  const baseFee = m && !pickup ? m.fee : 0;
  let fee = baseFee, feeReason = "";
  if (fee && profile.pro){ fee = 0; feeReason = "Akelny Pro"; }
  if (fee && m.promo?.type === "freedel"){ fee = 0; feeReason = "Restaurant offer"; }
  const offer = m?.promo?.type === "pct" ? sub * m.promo.value / 100 : 0;
  let promoDisc = 0, promoNote = "";
  const code = appliedPromo && PROMO_CODES[appliedPromo];
  if (code){
    if (code.min && sub < code.min) promoNote = `Add ${money(code.min - sub)} more to use ${appliedPromo}.`;
    else {
      promoDisc = code.calc(sub - offer);
      if (code.freeDelivery && fee){ fee = 0; feeReason = appliedPromo; }
    }
  }
  promoDisc = Math.min(promoDisc, Math.max(0, sub - offer));
  const service = sub ? Math.min(3, Math.max(0.5, sub * 0.03)) : 0;
  const tipAmt = pickup || !sub ? 0 : tip;
  const taxable = Math.max(0, sub - offer - promoDisc);
  const taxAmt = taxable * TAX_RATE;
  const total = sub ? taxable + fee + service + tipAmt + taxAmt : 0;
  const minOrder = m ? m.minOrder : 0;
  return {rows, sub, offer, offerLabel: m?.promo?.label, promoDisc, promoNote, baseFee, fee, feeReason, service, tip: tipAmt, tax: taxAmt, total, minOrder, short: sub ? Math.max(0, minOrder - sub) : 0, restaurant: r, meta: m};
}
// kept for compatibility with the original API
const subtotal = () => totals().sub;
const tax = () => totals().tax;
const total = () => totals().total;

function toast(message){
  const el = $("#toast"); if (!el) return;
  el.textContent = message; el.classList.add("show");
  clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove("show"), 2600);
}

function updateCounts(){
  const n = itemCount();
  $("#cart-count").textContent = n;
  $("#cart-pill-count").textContent = n;
  $("#fav-count").textContent = favorites.length;
  const bar = $("#mobile-cart-bar");
  const showBar = n > 0 && ["welcome", "restaurants", "menu"].includes(currentPage);
  bar.classList.toggle("hidden", !showBar);
  if (showBar) bar.innerHTML = `<span><b>${n}</b>View cart</span><span>${money(totals().sub)} →</span>`;
}

function selectedAddress(){ return addresses.find(a => a.id === selectedAddressId) || null; }
function updateAddressLabel(){
  const a = selectedAddress();
  if (mode === "Pickup"){
    $("#address-caption").textContent = "Pickup mode";
    $("#address-label").textContent = "Collect from the restaurant";
  } else {
    $("#address-caption").textContent = a ? `Deliver to · ${a.label}` : "Deliver to";
    $("#address-label").textContent = a ? `${a.street}, ${a.city}` : "Set your address";
  }
}

/* ---------- 5. Rendering ---------- */
function showPage(page, preset){
  if (page === "menu" && !restaurant(selectedRestaurant)) selectedRestaurant = activeRestaurants()[0]?.id || "";
  if (page === "restaurants" && preset) applyPreset(preset);
  closeOverlays();
  hideSearchResults();
  clearInterval(trackTimer);
  currentPage = page;
  $$(".page").forEach(p => p.classList.add("hidden"));
  const target = $("#" + page + "-page");
  if (target){
    target.classList.remove("hidden", "page-enter");
    void target.offsetWidth; // restart the entrance animation
    target.classList.add("page-enter");
  }
  $$(".nav-link").forEach(b => {
    const match = b.dataset.page === page && (page !== "restaurants" || (b.dataset.preset || "all") === currentPreset);
    b.classList.toggle("active", match);
  });
  if (page === "welcome") renderHome();
  if (page === "restaurants") renderRestaurants();
  if (page === "menu") renderMenu();
  if (page === "list") renderList();
  if (page === "checkout") renderCheckout();
  if (page === "success"){ renderTracking(true); trackTimer = setInterval(() => renderTracking(false), 1000); }
  if (page === "orders") renderOrders();
  if (page === "account") renderAccount();
  if (page === "admin") renderAdmin();
  updateCounts();
  Akelny3D.setHeroActive(page === "welcome");
  window.scrollTo({top: 0, behavior: reduceMotion ? "auto" : "smooth"});
}

function applyPreset(preset){
  rFilters = freshFilters();
  currentPreset = preset;
  if (preset === "offers") rFilters.offers = true;
  if (preset === "favorites") rFilters.favorites = true;
  if (preset.startsWith("cuisine:")) rFilters.cuisine = preset.slice(8);
}

function rerenderCurrent(){
  const fn = {welcome: renderHome, restaurants: renderRestaurants, menu: renderMenu, list: renderList, checkout: renderCheckout}[currentPage];
  if (fn) fn();
  if (!$("#cart-drawer").classList.contains("hidden")) renderDrawer();
  updateCounts();
}

/* --- Cards --- */
function restaurantCardHTML(r, i){
  const m = meta(r), fav = favorites.includes(r.id);
  return `
  <article class="restaurant-card tilt" style="--i:${i}" data-restaurant="${esc(r.id)}">
    <div class="card-media">
      <img src="${esc(r.image)}" alt="${esc(r.name)}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80'">
      ${m.promo ? `<span class="promo-tag">🏷️ ${esc(m.promo.label)}</span>` : ""}
      <button class="fav-btn ${fav ? "on" : ""}" data-fav="${esc(r.id)}" aria-label="${fav ? "Remove from" : "Add to"} favorites">${fav ? "♥" : "♡"}</button>
    </div>
    <div class="restaurant-info">
      <span class="logo-badge">${esc(initials(r.name))}</span>
      <span class="eta-badge">${m.eta}–${m.eta + 10}<small>MIN</small></span>
      <h3>${esc(r.name)}</h3>
      <p class="cuisine-line">${esc(r.cuisine)}</p>
      <div class="meta-row"><span class="star">★ ${m.rating.toFixed(1)}</span><span>(${m.ratingCount}+)</span><span>${feeText(r)}</span><span>Min ${money(m.minOrder)}</span><span>📍 ${m.distance.toFixed(1)} km</span></div>
    </div>
  </article>`;
}

function dishCardHTML(d, i, popular){
  return `
  <article class="dish-card tilt" style="--i:${i}" data-item="${esc(d.id)}">
    <div class="dish-content">
      ${popular ? '<span class="popular-tag">🔥 POPULAR</span>' : ""}
      <span class="dish-category">${esc(d.category)}</span>
      <h3>${esc(d.name)}</h3>
      <p class="dish-description">${esc(d.description)}</p>
      <span class="dish-price">${money(d.price)}</span>
    </div>
    <div class="dish-image">
      <img src="${esc(d.image)}" alt="${esc(d.name)}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80'">
      <span class="qty-badge hidden" data-qty-badge="${esc(d.id)}"></span>
      <button class="add-button" data-add="${esc(d.id)}" aria-label="Quick add ${esc(d.name)}">＋</button>
    </div>
  </article>`;
}

function railHTML(id, title, sub, items, preset){
  if (!items.length) return "";
  return `
  <div class="section-head reveal revealed">
    <div><h2>${title}</h2>${sub ? `<p class="sub">${sub}</p>` : ""}</div>
    <div class="rail-arrows">
      ${preset ? `<button class="ghost-button small" style="width:auto;border-radius:999px;font-size:12px" data-page="restaurants" data-preset="${preset}">See all</button>` : ""}
      <button data-rail-scroll="${id}:-1" aria-label="Scroll left">‹</button><button data-rail-scroll="${id}:1" aria-label="Scroll right">›</button>
    </div>
  </div>
  <div class="rail" id="${id}">${items.join("")}</div>`;
}

/* --- Home --- */
let promoIndex = 0, promoTimer = null, promoHover = false;
function renderHome(){
  $("#cuisine-rail").innerHTML = CUISINES.map((c, i) =>
    `<button class="cuisine-tile" style="--i:${i}" data-cuisine="${c.name}"><span class="bubble">${c.emoji}</span>${c.name}</button>`).join("");

  if (!$("#promo-track").children.length){
    $("#promo-track").innerHTML = PROMO_SLIDES.map(s => `
      <div class="promo-slide">
        <div><p class="eyebrow">${s.eyebrow}</p><h3>${s.title}</h3><p>${s.text}</p>
        ${s.code ? `<button class="code-chip" data-copy-code="${s.code}">🏷️ ${s.code} · Apply</button>` : `<button class="primary-button gold-button" data-page="${s.page}">Learn more <span>→</span></button>`}</div>
        <div class="promo-emoji">${s.emoji}</div>
      </div>`).join("");
    $("#promo-dots").innerHTML = PROMO_SLIDES.map((_, i) => `<button data-promo-dot="${i}" aria-label="Offer ${i + 1}"></button>`).join("");
    goPromo(0);
  }

  const list = activeRestaurants();
  const cards = arr => arr.map((r, i) => restaurantCardHTML(r, i));
  let html = "";

  // Order again
  const seen = new Set(), again = [];
  for (const o of orders){
    const r = restaurant(o.restaurantId);
    if (r && r.active && !seen.has(r.id)){ seen.add(r.id); again.push({o, r}); }
    if (again.length >= 6) break;
  }
  html += railHTML("rail-again", "Order again", "Your recent kitchens, one tap away.", again.map(({o, r}, i) => `
    <article class="restaurant-card reorder-card tilt" style="--i:${i}" data-restaurant="${esc(r.id)}">
      <div class="card-media"><img src="${esc(r.image)}" alt="${esc(r.name)}" loading="lazy"></div>
      <div class="restaurant-info"><span class="logo-badge">${esc(initials(r.name))}</span><h3>${esc(r.name)}</h3><p>${o.items.map(it => `${esc(it.name)} ×${it.qty}`).join(" · ")}</p><button class="primary-button" data-reorder="${o.id}">↻ Reorder · ${money(o.total)}</button></div>
    </article>`), null);

  const favList = list.filter(r => favorites.includes(r.id));
  html += railHTML("rail-favs", "Your favorites ♥", "", cards(favList), "favorites");
  html += railHTML("rail-offers", "Offers for you 🏷️", "Discounts and free delivery, applied automatically.", cards(list.filter(r => meta(r).promo)), "offers");
  html += railHTML("rail-fast", "Fastest delivery ⚡", "Hot food, short wait.", cards([...list].sort((a, b) => meta(a).eta - meta(b).eta).slice(0, 8)), null);
  html += railHTML("rail-top", "Top rated ⭐", "Loved by the Akelny community.", cards([...list].sort((a, b) => meta(b).rating - meta(a).rating).slice(0, 8)), null);
  $("#home-rails").innerHTML = html;
  animateHeroCounts();
}

function goPromo(i){
  const n = PROMO_SLIDES.length;
  promoIndex = (i + n) % n;
  $("#promo-track").style.transform = `translateX(${-promoIndex * 100}%)`;
  $$("#promo-dots button").forEach((b, k) => b.classList.toggle("active", k === promoIndex));
}
function startPromoAutoplay(){
  clearInterval(promoTimer);
  if (reduceMotion) return;
  promoTimer = setInterval(() => { if (!promoHover && currentPage === "welcome" && !document.hidden) goPromo(promoIndex + 1); }, 5000);
}

/* --- Restaurants listing --- */
function renderRestaurants(){
  // sync controls with state
  $$('[name="rsort"]').forEach(r => r.checked = r.value === rFilters.sort);
  $$("[data-rfilter]").forEach(c => c.checked = !!rFilters[c.dataset.rfilter]);
  const s = $("#restaurant-search"); if (document.activeElement !== s) s.value = rFilters.q;

  $("#cuisine-chips").innerHTML = [{name: "All", emoji: "🍽️"}, ...CUISINES].map(c =>
    `<button class="chip ${rFilters.cuisine === c.name ? "active" : ""}" data-cuisine="${c.name}">${c.emoji} ${c.name}</button>`).join("");

  const q = rFilters.q.trim().toLowerCase();
  let list = activeRestaurants().filter(r => {
    const m = meta(r);
    if (!matchesCuisine(r, rFilters.cuisine)) return false;
    if (q){
      const menuText = dishes.filter(d => d.restaurantId === r.id).map(d => d.name).join(" ");
      if (!(r.name + " " + r.cuisine + " " + r.description + " " + menuText).toLowerCase().includes(q)) return false;
    }
    if (rFilters.offers && !m.promo) return false;
    if (rFilters.freeDel && effectiveFee(r) !== 0) return false;
    if (rFilters.rating4 && m.rating < 4.5) return false;
    if (rFilters.fast && m.eta + 10 > 30) return false;
    if (rFilters.favorites && !favorites.includes(r.id)) return false;
    return true;
  });
  const by = {
    recommended: (a, b) => (!!meta(b).promo - !!meta(a).promo) || (meta(b).rating - meta(a).rating),
    rating: (a, b) => meta(b).rating - meta(a).rating,
    eta: (a, b) => meta(a).eta - meta(b).eta,
    fee: (a, b) => effectiveFee(a) - effectiveFee(b),
    min: (a, b) => meta(a).minOrder - meta(b).minOrder,
    distance: (a, b) => meta(a).distance - meta(b).distance
  }[rFilters.sort];
  list.sort(by);

  $("#restaurant-count").textContent = `${list.length} restaurant${list.length === 1 ? "" : "s"}`;
  const labels = {offers: "🏷️ Offers", freeDel: "🛵 Free delivery", rating4: "⭐ 4.5+", fast: "⚡ Under 30 min", favorites: "♡ Favorites"};
  const chips = Object.keys(labels).filter(k => rFilters[k]).map(k => `<button data-clear-filter="${k}">${labels[k]} ✕</button>`);
  if (rFilters.cuisine !== "All") chips.unshift(`<button data-clear-filter="cuisine">${esc(rFilters.cuisine)} ✕</button>`);
  if (q) chips.unshift(`<button data-clear-filter="q">“${esc(rFilters.q)}” ✕</button>`);
  $("#active-filters").innerHTML = chips.join("");

  $("#restaurant-grid").innerHTML = list.map(restaurantCardHTML).join("") ||
    `<div class="empty-state"><div class="big">🔍</div><h3>No restaurants match these filters.</h3><button class="ghost-button" data-reset-filters>Clear filters</button></div>`;
}

/* --- Menu (single restaurant) --- */
let spyObserver = null;
function renderMenu(){
  const r = restaurant(selectedRestaurant);
  if (!r){ $("#menu-grid").innerHTML = "<p>No restaurant selected.</p>"; return; }
  const m = meta(r), fav = favorites.includes(r.id);
  $("#menu-restaurant-name").textContent = r.name.toUpperCase();
  $("#menu-restaurant-banner").innerHTML = `
    <img src="${esc(r.image)}" alt="">
    <div class="banner-content">
      <div class="banner-logo">${esc(initials(r.name))}</div>
      <div class="banner-text">
        <span class="eyebrow gold">${esc(r.cuisine)}</span>
        <h1>${esc(r.name)}</h1>
        <p>${esc(r.description)}</p>
        <div class="banner-meta">
          <span>★ ${m.rating.toFixed(1)} (${m.ratingCount}+ ratings)</span>
          <span>${mode === "Pickup" ? "🛍️ Ready in " + m.eta + " min" : "⏱ " + m.etaLabel}</span>
          <span>${feeText(r)}</span>
          <span>🧾 Min ${money(m.minOrder)}</span>
          <span>📍 ${m.distance.toFixed(1)} km</span>
          ${m.promo ? `<span class="offer">🏷️ ${esc(m.promo.label)}</span>` : ""}
        </div>
      </div>
      <button class="fav-btn ${fav ? "on" : ""}" data-fav="${esc(r.id)}" aria-label="Favorite">${fav ? "♥" : "♡"}</button>
    </div>`;

  const q = ($("#search")?.value || "").trim().toLowerCase(), sort = $("#sort")?.value || "default";
  let items = currentDishes().filter(d => d.available && (d.name + " " + d.description).toLowerCase().includes(q));
  const sorter = sort === "low" ? (a, b) => a.price - b.price : sort === "high" ? (a, b) => b.price - a.price : null;

  const sections = [];
  if (!q && items.length >= 4){
    const counts = {};
    orders.forEach(o => o.items.forEach(it => { counts[it.id] = (counts[it.id] || 0) + it.qty; }));
    const popular = [...items].sort((a, b) => (counts[b.id] || 0) - (counts[a.id] || 0)).slice(0, 3);
    sections.push({id: "sec-popular", title: "🔥 Popular", items: popular, popular: true});
  }
  CATEGORIES.forEach(c => {
    let list = items.filter(d => d.category === c);
    if (sorter) list = [...list].sort(sorter);
    if (list.length) sections.push({id: "sec-" + c.replace(/\s+/g, "-").toLowerCase(), title: c, items: list});
  });

  $("#dish-count").textContent = items.length + " dishes";
  $("#menu-cats").innerHTML = sections.map((s, i) => `<button class="${i === 0 ? "active" : ""}" data-scroll-to="${s.id}">${s.title}<small>${s.items.length}</small></button>`).join("");
  let k = 0;
  $("#menu-grid").innerHTML = sections.map(s => `
    <section class="menu-section" id="${s.id}">
      <h2>${s.title} <small>${s.items.length} items</small></h2>
      <div class="dish-grid">${s.items.map(d => dishCardHTML(d, k++, s.popular)).join("")}</div>
    </section>`).join("") || '<div class="empty-state"><div class="big">🍽️</div><h3>No dishes found.</h3></div>';

  renderMenuCart();
  updateQtyBadges();
  setupScrollSpy();
}

function setupScrollSpy(){
  spyObserver?.disconnect();
  if (!("IntersectionObserver" in window)) return;
  spyObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) $$("#menu-cats button").forEach(b => b.classList.toggle("active", b.dataset.scrollTo === e.target.id));
    });
  }, {rootMargin: "-170px 0px -60% 0px"});
  $$(".menu-section").forEach(s => spyObserver.observe(s));
}

function updateQtyBadges(){
  const per = {};
  cart.lines.forEach(l => { per[l.dishId] = (per[l.dishId] || 0) + l.qty; });
  $$("[data-qty-badge]").forEach(b => {
    const n = per[b.dataset.qtyBadge] || 0;
    b.classList.toggle("hidden", !n);
    b.textContent = n + "×";
  });
}

/* --- Cart content (shared by mini cart, drawer) --- */
function minProgressHTML(t){
  if (!t.short) return "";
  const pct = Math.min(100, (t.sub / t.minOrder) * 100);
  return `<div class="min-progress">Add ${money(t.short)} more to reach the ${money(t.minOrder)} minimum order<div class="bar"><i style="width:${pct}%"></i></div></div>`;
}

function miniLinesHTML(t){
  return `<div class="mini-lines">${t.rows.map(({line, dish: d, qty, total}, i) => `
    <div class="mini-line" style="animation-delay:${i * 40}ms">
      <div><strong>${esc(d.name)}</strong>${optionsLabel(line, d) ? `<small>${esc(optionsLabel(line, d))}</small>` : ""}
        <div class="qty-control"><button data-qty="${esc(line.key)}" data-change="-1" aria-label="Decrease">−</button><span>${qty}</span><button data-qty="${esc(line.key)}" data-change="1" aria-label="Increase">＋</button></div>
      </div>
      <strong>${money(total)}</strong>
    </div>`).join("")}</div>`;
}

function renderMenuCart(){
  const el = $("#menu-cart"); if (!el) return;
  const t = totals();
  if (!t.rows.length){
    el.innerHTML = `<h3>Your order</h3><div class="mini-empty"><div>🛒</div><p>Your cart is empty.<br>Add something tasty!</p></div>`;
    return;
  }
  el.innerHTML = `<h3>Your order</h3><p class="muted" style="margin:0">From <strong>${esc(t.restaurant?.name || "")}</strong></p>
    ${miniLinesHTML(t)}${minProgressHTML(t)}
    <div class="mini-total"><span>Subtotal</span><span>${money(t.sub)}</span></div>
    <button class="primary-button" data-go-checkout ${t.short ? "disabled" : ""}>Go to checkout <span>→</span></button>`;
}

function renderDrawer(){
  const t = totals(), el = $("#cart-drawer-body");
  if (!t.rows.length){
    el.innerHTML = `<div class="mini-empty"><div>🛒</div><h3>Your cart is empty</h3><p>Browse restaurants and add your favorites.</p><button class="primary-button" data-page="restaurants" data-preset="all">Explore restaurants <span>→</span></button></div>`;
    return;
  }
  el.innerHTML = `<p class="muted" style="margin:0 0 4px">Order from <strong>${esc(t.restaurant?.name || "")}</strong> · ${mode}</p>
    ${miniLinesHTML(t)}${minProgressHTML(t)}
    <div class="summary-line"><span>Subtotal</span><strong>${money(t.sub)}</strong></div>
    ${t.offer ? `<div class="summary-line discount"><span>${esc(t.offerLabel)}</span><strong>−${money(t.offer)}</strong></div>` : ""}
    <div class="drawer-actions">
      <button class="primary-button" data-go-checkout ${t.short ? "disabled" : ""}>Go to checkout · ${money(t.total)} <span>→</span></button>
      <button class="ghost-button" data-page="list">View full list</button>
      <button class="link-button danger-text" data-clear-cart>Clear cart</button>
    </div>`;
}

/* --- Cart actions --- */
function addLine(dishId, opts, sourceImg){
  const d = dish(dishId); if (!d || !d.available) return false;
  if (cart.lines.length && cart.restaurantId && cart.restaurantId !== d.restaurantId){
    const from = restaurant(cart.restaurantId)?.name || "another restaurant";
    if (!confirm(`Your cart has items from ${from}. Start a new cart with ${restaurant(d.restaurantId)?.name}?`)) return false;
    cart.lines = [];
    appliedPromo = null;
  }
  cart.restaurantId = d.restaurantId;
  const key = lineKey(dishId, opts.size, opts.addons, opts.note);
  const existing = cart.lines.find(l => l.key === key);
  if (existing) existing.qty += opts.qty;
  else cart.lines.push({key, dishId, qty: opts.qty, size: opts.size, addons: [...opts.addons], note: opts.note.trim()});
  save();
  flyToCart(sourceImg);
  afterCartChange();
  toast(`${opts.qty > 1 ? opts.qty + "× " : ""}${d.name} added to your cart`);
  return true;
}

// Quick "+" button: default options
function addToCart(id, button){
  const img = button?.closest(".dish-card")?.querySelector(".dish-image img");
  if (addLine(id, {size: "regular", addons: [], note: "", qty: 1}, img) && button){
    button.classList.add("added"); button.textContent = "✓";
    clearTimeout(button._reset);
    button._reset = setTimeout(() => { button.classList.remove("added"); button.textContent = "＋"; }, 1300);
  }
}

function setQty(key, delta){
  const l = cart.lines.find(x => x.key === key); if (!l) return;
  l.qty += delta;
  if (l.qty <= 0) cart.lines = cart.lines.filter(x => x !== l);
  afterCartChange(); save();
}
function removeItem(key){ cart.lines = cart.lines.filter(x => x.key !== key); afterCartChange(); save(); }

function afterCartChange(){
  if (!cart.lines.length){ cart.restaurantId = null; }
  save();
  updateCounts();
  updateQtyBadges();
  renderMenuCart();
  if (!$("#cart-drawer").classList.contains("hidden")) renderDrawer();
  if (currentPage === "list") renderList();
  if (currentPage === "checkout"){ if (!itemCount()) showPage("list"); else renderCheckoutSummary(); }
}

function goCheckout(){
  const t = totals();
  if (!t.rows.length) return;
  if (t.short){ toast(`Add ${money(t.short)} more to reach the minimum order.`); return; }
  showPage("checkout");
}

/* --- Item customisation modal --- */
function openItem(id){
  const d = dish(id); if (!d) return;
  itemState = {dishId: id, size: "regular", addons: [], note: "", qty: 1};
  const adds = addonList(d);
  $("#item-modal-body").innerHTML = `
    <button class="modal-close" data-close aria-label="Close">✕</button>
    <div class="item-hero"><img src="${esc(d.image)}" alt="${esc(d.name)}"></div>
    <div class="item-body">
      <span class="dish-category">${esc(d.category)} · ${esc(restaurant(d.restaurantId)?.name || "")}</span>
      <h2>${esc(d.name)}</h2>
      <p>${esc(d.description)}</p>
      <span class="item-price">${money(d.price)}</span>
      <div class="opt-group"><h4>Choose a size <em>Required</em></h4>
        ${SIZES.map((s, i) => `<label class="opt-row"><input type="radio" name="item-size" value="${s.id}" ${i === 0 ? "checked" : ""}><span>${s.label}</span><small>${s.price ? "+" + money(s.price) : ""}</small></label>`).join("")}
      </div>
      ${adds.length ? `<div class="opt-group"><h4>Add extras <em>Optional</em></h4>
        ${adds.map(a => `<label class="opt-row"><input type="checkbox" data-item-addon="${a.id}"><span>${a.label}</span><small>${a.price ? "+" + money(a.price) : "Free"}</small></label>`).join("")}
      </div>` : ""}
      <div class="opt-group"><h4>Special instructions <em>Optional</em></h4>
        <textarea id="item-note" rows="2" maxlength="120" placeholder="e.g. no onions, sauce on the side"></textarea>
      </div>
    </div>
    <div class="item-footer">
      <div class="qty-control big"><button data-item-qty="-1" aria-label="Decrease">−</button><span id="item-qty">1</span><button data-item-qty="1" aria-label="Increase">＋</button></div>
      <button class="primary-button" id="item-add" data-item-add>Add to cart</button>
    </div>`;
  updateItemButton();
  openOverlay("item-modal");
}
function updateItemButton(){
  if (!itemState) return;
  const d = dish(itemState.dishId);
  const price = unitPrice(itemState, d) * itemState.qty;
  $("#item-qty").textContent = itemState.qty;
  $("#item-add").innerHTML = `Add ${itemState.qty} to cart · ${money(price)} <span>→</span>`;
}

/* --- List page --- */
function renderList(){
  const el = $("#list-layout"), t = totals();
  if (!t.rows.length){
    el.innerHTML = `<div class="empty-cart"><div class="empty-icon">🛒</div><h2>Your list is waiting for something delicious.</h2><p>Choose a restaurant and add a few favorites.</p><button class="primary-button" data-page="restaurants" data-preset="all">Explore restaurants <span>→</span></button></div>`;
    $("#list-upsell").innerHTML = "";
    return;
  }
  el.innerHTML = `<div class="cart-list"><div class="list-restaurant"><strong>${esc(t.restaurant?.name || "Restaurant")}</strong><span>${t.rows.length} different items · ${mode}</span></div>${t.rows.map(({line, dish: d, qty, unit, total: lt}, i) => `
    <div class="cart-row" style="--i:${i}"><img class="cart-thumb" src="${esc(d.image)}" alt="${esc(d.name)}"><div><span class="dish-category">${esc(d.category)}</span><h3>${esc(d.name)}</h3><p>${money(unit)} each</p>${optionsLabel(line, d) ? `<p class="opts">${esc(optionsLabel(line, d))}</p>` : ""}</div><div class="cart-controls"><strong>${money(lt)}</strong><div class="qty-control"><button data-qty="${esc(line.key)}" data-change="-1" aria-label="Decrease">−</button><span>${qty}</span><button data-qty="${esc(line.key)}" data-change="1" aria-label="Increase">＋</button></div><button class="remove-button" data-remove="${esc(line.key)}">Remove</button></div></div>`).join("")}</div>
    <aside class="summary-card">${summaryHTML("checkout", "Continue to checkout", true)}</aside>`;

  const inCart = new Set(cart.lines.map(l => l.dishId));
  const extras = dishes.filter(d => d.restaurantId === cart.restaurantId && d.available && !inCart.has(d.id)).slice(0, 6);
  $("#list-upsell").innerHTML = extras.length ? railHTML("rail-upsell", "Add something extra?", "Popular add-ons from the same kitchen.", extras.map((d, i) => dishCardHTML(d, i)), null) : "";
  updateQtyBadges();
}

/* --- Summary card (list + checkout) --- */
function promoBoxHTML(t){
  if (appliedPromo){
    return `<div class="promo-applied"><span>🏷️ ${esc(appliedPromo)} — ${esc(PROMO_CODES[appliedPromo].label)}</span><button class="link-button" data-remove-promo>Remove</button></div>
      ${t.promoNote ? `<p class="promo-hints">${esc(t.promoNote)}</p>` : ""}`;
  }
  return `<div class="promo-box"><input id="promo-input" placeholder="Promo code" aria-label="Promo code"><button data-apply-promo>Apply</button></div>
    <p class="promo-hints">Try: ${Object.keys(PROMO_CODES).map(c => `<button data-copy-code="${c}">${c}</button>`).join("")}</p>`;
}

function summaryHTML(action, label, withPromo){
  const t = totals();
  let feeLine;
  if (mode === "Pickup") feeLine = `<strong>Pickup · free</strong>`;
  else if (!t.fee && t.baseFee) feeLine = `<strong><s>${money(t.baseFee)}</s>Free</strong>`;
  else feeLine = `<strong>${money(t.fee)}</strong>`;
  return `<h2>Order summary</h2>
    ${withPromo ? promoBoxHTML(t) : ""}
    <div class="summary-line"><span>Subtotal</span><strong>${money(t.sub)}</strong></div>
    ${t.offer ? `<div class="summary-line discount"><span>🏷️ ${esc(t.offerLabel)}</span><strong>−${money(t.offer)}</strong></div>` : ""}
    ${t.promoDisc ? `<div class="summary-line discount"><span>🎟️ Code ${esc(appliedPromo)}</span><strong>−${money(t.promoDisc)}</strong></div>` : ""}
    <div class="summary-line"><span>Delivery fee${t.feeReason ? ` <small>(${esc(t.feeReason)})</small>` : ""}</span>${feeLine}</div>
    <div class="summary-line"><span>Service fee</span><strong>${money(t.service)}</strong></div>
    ${t.tip ? `<div class="summary-line"><span>Rider tip</span><strong>${money(t.tip)}</strong></div>` : ""}
    <div class="summary-line"><span>Tax (8%)</span><strong>${money(t.tax)}</strong></div>
    <div class="summary-line summary-total"><span>Total</span><strong>${money(t.total)}</strong></div>
    ${minProgressHTML(t)}
    <p class="summary-note">Includes the estimated 8% tax. No online payment in this demo.</p>
    <button class="primary-button" data-summary-action="${action}" ${t.short ? "disabled" : ""}>${label} <span>→</span></button>`;
}

/* --- Checkout --- */
function syncModeUI(){
  $$("[data-mode]").forEach(b => b.classList.toggle("active", b.dataset.mode === mode));
  const f = $("#fulfilment"); if (f) f.value = mode;
  updateAddressLabel();
}

function setMode(m){
  if (m === mode) return;
  mode = m; save(); syncModeUI();
  toast(m === "Pickup" ? "🛍️ Switched to pickup — no delivery fee" : "🛵 Switched to delivery");
  rerenderCurrent();
}

function fillAddressFields(a){
  if (!a) return;
  $("#building-number").value = a.building; $("#apt-number").value = a.apt;
  $("#address").value = a.street; $("#city").value = a.city;
}

function renderCheckout(){
  if (!itemCount()){ showPage("list"); return; }
  syncModeUI();
  const t = totals(), pickup = mode === "Pickup";
  $("#address-section").classList.toggle("hidden", pickup);
  $("#tip-section").classList.toggle("hidden", pickup);
  $("#pickup-info").classList.toggle("hidden", !pickup);
  if (pickup && t.restaurant){
    $("#pickup-info").innerHTML = `🛍️ Collect from <strong>${esc(t.restaurant.name)}</strong> · 📍 ${t.meta.distance.toFixed(1)} km away<br>Ready in about <strong>${t.meta.eta} min</strong>. Show your order number at the counter.`;
  }
  $("#asap-eta").textContent = pickup ? `Ready in ~${t.meta.eta} min` : t.meta.etaLabel;

  // Prefill from profile & saved address (only empty fields)
  if (!$("#customer-name").value) $("#customer-name").value = profile.name || "";
  if (!$("#phone").value) $("#phone").value = profile.phone || "";
  if (!$("#address").value) fillAddressFields(selectedAddress());
  $("#saved-address-chips").innerHTML = addresses.map(a =>
    `<button type="button" class="chip ${a.id === selectedAddressId ? "active" : ""}" data-fill-address="${a.id}">${a.label === "Work" ? "💼" : a.label === "Home" ? "🏠" : "📍"} ${esc(a.label)} · ${esc(a.street)}</button>`).join("");
  $("#save-address").checked = !addresses.length;

  // Schedule slots (every 30 min from +1h)
  const sel = $("#schedule-time");
  if (!sel.options.length){
    const now = new Date(); now.setMinutes(now.getMinutes() + 60);
    now.setMinutes(Math.ceil(now.getMinutes() / 30) * 30, 0, 0);
    const opts = [];
    for (let i = 0; i < 10; i++){
      const d = new Date(now.getTime() + i * 30 * 60000);
      const day = d.getDate() === new Date().getDate() ? "Today" : "Tomorrow";
      opts.push(`<option>${day} ${d.toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"})}</option>`);
    }
    sel.innerHTML = opts.join("");
  }
  $$("#tip-row button").forEach(b => b.classList.toggle("active", Number(b.dataset.tip) === tip));
  $("#form-error").textContent = "";
  renderCheckoutSummary();
  $("#checkout-items").innerHTML = `<h2>Everything in your order</h2>${t.rows.map(({line, dish: d, qty, total: lt}) => `<div class="checkout-item"><div class="checkout-product"><img src="${esc(d.image)}" alt=""><span>${esc(d.name)} <small>× ${qty} · ${esc(optionsLabel(line, d) || restaurant(d.restaurantId)?.name || "")}</small></span></div><strong>${money(lt)}</strong></div>`).join("")}`;
}
function renderCheckoutSummary(){ $("#checkout-summary").innerHTML = summaryHTML("submit", "Place order", true); }

function validateCheckout(){
  const pickup = mode === "Pickup";
  const fields = ["customer-name", "phone", ...(pickup ? [] : ["building-number", "apt-number", "address", "city"])];
  let firstBad = null;
  $$("#checkout-form .invalid").forEach(el => el.classList.remove("invalid"));
  fields.forEach(id => {
    const el = $("#" + id), v = el.value.trim();
    const bad = !v || (id === "phone" && !/^[0-9+() -]{8,18}$/.test(v));
    if (bad){ el.classList.add("invalid"); firstBad = firstBad || el; }
  });
  if (firstBad){
    $("#form-error").textContent = firstBad.id === "phone" && firstBad.value.trim() ? "Please enter a valid phone number (8–18 digits)." : "Please fill in the highlighted fields.";
    firstBad.focus();
    return false;
  }
  $("#form-error").textContent = "";
  return true;
}

function placeOrder(event){
  event.preventDefault();
  if (!itemCount()){ showPage("list"); return; }
  if (!validateCheckout()) return;
  const t = totals();
  if (t.short){ toast(`Add ${money(t.short)} more to reach the minimum order.`); return; }
  const form = $("#checkout-form");
  const val = id => $("#" + id).value.trim();
  const when = form.querySelector('[name="when"]:checked').value;
  const pickup = mode === "Pickup";
  const order = {
    id: Date.now(), createdAt: Date.now(),
    restaurantId: cart.restaurantId, restaurantName: t.restaurant?.name || "",
    name: val("customer-name"), phone: val("phone"),
    buildingNumber: pickup ? "" : val("building-number"), aptNumber: pickup ? "" : val("apt-number"),
    address: pickup ? "Pickup" : val("address"), city: pickup ? "" : val("city"),
    notes: val("delivery-notes"),
    method: mode,
    schedule: when === "schedule" ? $("#schedule-time").value : "ASAP",
    payment: form.querySelector('[name="payment"]:checked').value,
    contactless: $("#contactless").checked, cutlery: $("#cutlery").checked,
    items: t.rows.map(({line, dish: d, qty, unit}) => ({id: d.id, name: d.name, restaurant: restaurant(d.restaurantId)?.name || "", price: unit, qty, image: d.image, size: line.size, addons: line.addons, note: line.note, options: optionsLabel(line, d)})),
    subtotal: t.sub, discount: t.offer + t.promoDisc, promoCode: t.promoDisc || (appliedPromo === "FREEDEL" && t.feeReason === "FREEDEL") ? appliedPromo : null,
    deliveryFee: t.fee, serviceFee: t.service, tip: t.tip, tax: t.tax, total: t.total,
    eta: t.meta?.eta || 30, date: new Date().toLocaleString(), status: "Received", manual: false, rating: 0
  };
  orders.unshift(order);

  // remember the customer's details for next time
  profile.name = order.name; profile.phone = order.phone;
  if (!pickup && $("#save-address").checked && !addresses.some(a => a.street === order.address && a.building === order.buildingNumber)){
    const a = {id: "a" + Date.now(), label: addresses.length ? "Other" : "Home", building: order.buildingNumber, apt: order.aptNumber, street: order.address, city: order.city};
    addresses.push(a); selectedAddressId = a.id;
  }
  cart = {restaurantId: null, lines: []};
  appliedPromo = null;
  save();
  form.reset();
  syncModeUI();
  trackingOrderId = order.id;
  showPage("success");
  Akelny3D.burst(); // 3D confetti celebration
}

/* ---------- 6. Tracking, orders, account, addresses ---------- */
function autoStatus(o){
  if (o.manual || o.status === "Cancelled") return o.status;
  const e = (Date.now() - (o.createdAt || o.id)) / 1000;
  let s = FLOW[0];
  STAGE_SECONDS.forEach((sec, i) => { if (e >= sec) s = FLOW[i]; });
  return s;
}
function syncOrderStatuses(){
  let changed = false;
  orders.forEach(o => { const s = autoStatus(o); if (s !== o.status){ o.status = s; changed = true; } });
  if (changed) save();
  return changed;
}
function routeProgress(o){
  if (o.status === "Completed") return 1;
  if (o.status !== "On the way") return 0;
  if (o.manual) return 0.5;
  const e = (Date.now() - (o.createdAt || o.id)) / 1000;
  return Math.min(1, Math.max(0, (e - STAGE_SECONDS[2]) / (STAGE_SECONDS[3] - STAGE_SECONDS[2])));
}

function renderTracking(full){
  syncOrderStatuses();
  const o = orders.find(x => x.id === trackingOrderId) || orders[0];
  if (!o){ $("#success-message").textContent = "No orders yet."; return; }
  trackingOrderId = o.id;
  const pickup = o.method === "Pickup";
  const idx = FLOW.indexOf(o.status), p = routeProgress(o);

  if (full){
    $("#success-message").textContent = `Thanks, ${o.name}. Order #${String(o.id).slice(-6)} from ${o.restaurantName || o.items[0]?.restaurant || "the restaurant"} has been received.`;
    const labels = pickup ? ["Order placed", "Preparing", "Ready for pickup", "Picked up"] : ["Order placed", "Preparing", "On the way", "Delivered"];
    const icons = pickup ? ["🧾", "👨‍🍳", "🛍️", "✅"] : ["🧾", "👨‍🍳", "🛵", "🏠"];
    $("#track-steps").innerHTML = labels.map((l, i) => `<div class="track-step" data-step="${i}"><span class="dot">${icons[i]}</span><span>${l}</span></div>`).join("");
    $(".track-map-wrap").classList.toggle("hidden", pickup);
    const extras = [o.schedule && o.schedule !== "ASAP" ? `🗓️ ${esc(o.schedule)}` : null, o.payment ? `💳 ${esc(o.payment)}` : null, o.contactless ? "🚪 Contactless" : null, o.cutlery ? "🍴 Cutlery" : null].filter(Boolean).join(" · ");
    $("#success-bill").innerHTML = `<strong>Order #${String(o.id).slice(-6)}</strong> · ${esc(o.method)}<br>${esc(o.name)} · ${esc(o.phone)}<br>${pickup ? "Pickup at the restaurant" : `${esc(o.buildingNumber)}, Apt ${esc(o.aptNumber)}, ${esc(o.address)}, ${esc(o.city)}`}${extras ? "<br>" + extras : ""}<hr>${o.items.map(i => `${esc(i.name)} × ${i.qty}${i.options ? ` <small>(${esc(i.options)})</small>` : ""} — ${money(i.price * i.qty)}`).join("<br>")}<hr>Subtotal: ${money(o.subtotal)}${o.discount ? `<br>Discounts: −${money(o.discount)}` : ""}${o.deliveryFee != null ? `<br>Delivery: ${money(o.deliveryFee)}` : ""}${o.serviceFee ? `<br>Service fee: ${money(o.serviceFee)}` : ""}${o.tip ? `<br>Rider tip: ${money(o.tip)}` : ""}<br>Tax (8%): ${money(o.tax)}<br><strong>Total: ${money(o.total)}</strong>`;
  }

  // ETA line
  let eta;
  if (o.status === "Cancelled") eta = "This order was cancelled.";
  else if (o.status === "Completed") eta = pickup ? "Picked up — enjoy your meal! 🎉" : "Delivered — enjoy your meal! 🎉";
  else {
    const frac = idx < 2 ? idx * 0.2 : 0.4 + 0.6 * p;
    const mins = Math.max(1, Math.round((o.eta || 30) * (1 - frac)));
    eta = `${pickup ? "Ready in" : "Arriving in"} ~${mins} min · ${o.status}`;
  }
  $("#track-eta").textContent = eta;

  $$(".track-step").forEach(s => {
    const i = Number(s.dataset.step);
    s.classList.toggle("done", i < idx || o.status === "Completed");
    s.classList.toggle("current", i === idx && o.status !== "Completed");
  });
  const ratio = o.status === "Cancelled" ? 0 : Math.min(1, (Math.max(0, idx) + (idx === 2 ? p : 0)) / 3);
  $("#track-steps").style.setProperty("--progress-ratio", ratio);

  // Map rider
  const route = $("#track-route"), prog = $("#track-progress"), rider = $("#track-rider");
  if (route && route.getTotalLength){
    const len = route.getTotalLength();
    prog.style.strokeDasharray = len;
    prog.style.strokeDashoffset = len * (1 - p);
    const pt = route.getPointAtLength(len * p);
    rider.style.transform = `translate(${pt.x}px, ${pt.y}px)`;
  }
  if (o.status === "Completed" || o.status === "Cancelled") clearInterval(trackTimer);
}

function renderOrders(){
  syncOrderStatuses();
  $$("[data-orders-tab]").forEach(b => b.classList.toggle("active", b.dataset.ordersTab === ordersTab));
  const active = o => !["Completed", "Cancelled"].includes(o.status);
  const list = orders.filter(o => ordersTab === "active" ? active(o) : !active(o));
  $("#orders-list").innerHTML = list.map((o, i) => {
    const cls = o.status === "Completed" ? "completed" : o.status === "Cancelled" ? "cancelled" : "live";
    const stars = o.status === "Completed" ? `<div class="stars" aria-label="Rate this order">${[1, 2, 3, 4, 5].map(n => `<button class="${n <= (o.rating || 0) ? "on" : ""}" data-rate="${o.id}:${n}" aria-label="${n} stars">★</button>`).join("")}</div>` : "";
    return `<div class="order-card" style="--i:${i}">
      <img src="${esc(o.items[0]?.image || "")}" alt="">
      <div><h3>${esc(o.restaurantName || o.items[0]?.restaurant || "Order")} <span class="status-pill ${cls}">${esc(o.status)}</span></h3>
        <p>#${String(o.id).slice(-6)} · ${esc(o.date)} · ${esc(o.method)}</p>
        <p>${o.items.map(it => `${esc(it.name)} ×${it.qty}`).join(" · ")}</p>
        <p><strong>${money(o.total)}</strong></p></div>
      <div class="order-actions">
        <div class="row">${active(o) ? `<button class="primary-button" data-track="${o.id}">Track live <span>→</span></button>` : `<button class="ghost-button" data-track="${o.id}">Receipt</button><button class="primary-button" data-reorder="${o.id}">↻ Reorder</button>`}</div>
        ${stars}
      </div>
    </div>`;
  }).join("") || `<div class="empty-state"><div class="big">${ordersTab === "active" ? "🛵" : "🧾"}</div><h3>${ordersTab === "active" ? "No active orders right now." : "No past orders yet."}</h3><button class="primary-button" data-page="restaurants" data-preset="all">Order something tasty <span>→</span></button></div>`;
}

function reorder(id){
  const o = orders.find(x => String(x.id) === String(id)); if (!o) return;
  const lines = o.items.map(it => ({it, d: dish(it.id)})).filter(x => x.d && x.d.available);
  if (!lines.length){ toast("These items are no longer available."); return; }
  const rid = lines[0].d.restaurantId;
  if (cart.lines.length && cart.restaurantId !== rid && !confirm("Replace your current cart with this order?")) return;
  if (cart.restaurantId !== rid) cart.lines = [];
  cart.restaurantId = rid;
  lines.forEach(({it, d}) => {
    const size = it.size || "regular", addons = it.addons || [], note = it.note || "";
    const key = lineKey(d.id, size, addons, note);
    const ex = cart.lines.find(l => l.key === key);
    if (ex) ex.qty += it.qty; else cart.lines.push({key, dishId: d.id, qty: it.qty, size, addons: [...addons], note});
  });
  save(); afterCartChange(); bumpCart();
  toast("Added your previous order to the cart");
  openOverlay("cart-drawer");
}

function renderAccount(){
  $("#profile-name").value = profile.name || "";
  $("#profile-phone").value = profile.phone || "";
  $("#pro-card").innerHTML = profile.pro
    ? `<p class="eyebrow gold">AKELNY PRO · ACTIVE</p><h2>You're a Pro member 👑</h2><ul><li>Free delivery on every order</li><li>Shown at checkout automatically</li></ul><button class="ghost-button" data-toggle-pro>Cancel membership (demo)</button>`
    : `<p class="eyebrow gold">AKELNY PRO</p><h2>Free delivery, every time.</h2><p>Demo membership: no payment is taken. Turn it on to see delivery fees disappear at checkout.</p><button class="primary-button gold-button" data-toggle-pro>Join Akelny Pro <span>→</span></button>`;
  $("#account-addresses").innerHTML = addresses.map(a => `
    <div class="address-option ${a.id === selectedAddressId ? "active" : ""}">
      <span class="ico">${a.label === "Work" ? "💼" : a.label === "Home" ? "🏠" : "📍"}</span>
      <span><strong>${esc(a.label)}${a.id === selectedAddressId ? " · default" : ""}</strong>${esc(a.building)}, Apt ${esc(a.apt)}, ${esc(a.street)}, ${esc(a.city)}</span>
      <button class="link-button" data-select-address="${a.id}">Use</button>
      <button class="link-button danger-text" style="margin:0" data-del-address="${a.id}">Delete</button>
    </div>`).join("") || '<p class="muted">No saved addresses yet.</p>';
  const favs = restaurants.filter(r => favorites.includes(r.id));
  $("#account-favs").innerHTML = favs.map(r => `<div class="fav-mini" data-restaurant="${esc(r.id)}"><img src="${esc(r.image)}" alt=""><span>${esc(r.name)}</span><button class="fav-btn on" style="position:static" data-fav="${esc(r.id)}" aria-label="Remove favorite">♥</button></div>`).join("") || '<p class="muted">Tap ♡ on any restaurant to save it here.</p>';
}

function renderAddressModal(){
  $("#address-list").innerHTML = addresses.map(a => `
    <button class="address-option ${a.id === selectedAddressId ? "active" : ""}" data-select-address="${a.id}">
      <span class="ico">${a.label === "Work" ? "💼" : a.label === "Home" ? "🏠" : "📍"}</span>
      <span><strong>${esc(a.label)}</strong>${esc(a.building)}, Apt ${esc(a.apt)}, ${esc(a.street)}, ${esc(a.city)}</span>
      ${a.id === selectedAddressId ? "✓" : ""}
    </button>`).join("") + (mode === "Pickup"
      ? `<button class="address-option" data-mode="Delivery"><span class="ico">🛵</span><span><strong>Switch to delivery</strong>You're in pickup mode</span></button>`
      : `<button class="address-option" data-mode="Pickup"><span class="ico">🛍️</span><span><strong>Pick up instead</strong>Collect from the restaurant, no delivery fee</span></button>`);
}

function selectAddress(id){
  selectedAddressId = id; save(); updateAddressLabel();
  if (mode === "Pickup"){ mode = "Delivery"; save(); syncModeUI(); }
  if (currentPage === "checkout") fillAddressFields(selectedAddress());
  toast(`📍 Delivering to ${selectedAddress()?.label || "your address"}`);
}

/* --- Overlays --- */
function openOverlay(id){
  if (id === "address") id = "address-modal";
  if (id === "cart") id = "cart-drawer";
  if (id === "address-modal") renderAddressModal();
  if (id === "cart-drawer") renderDrawer();
  $("#" + id).classList.remove("hidden");
  document.body.classList.add("locked");
}
function closeOverlays(){
  $$(".modal, .drawer").forEach(m => m.classList.add("hidden"));
  document.body.classList.remove("locked");
  itemState = null;
}

/* --- Global search --- */
function hideSearchResults(){ $$(".search-results").forEach(b => b.classList.add("hidden")); }
function renderSearchResults(input, box){
  const q = input.value.trim().toLowerCase();
  if (!q){ box.classList.add("hidden"); return; }
  const rs = activeRestaurants().filter(r => (r.name + " " + r.cuisine).toLowerCase().includes(q)).slice(0, 4);
  const activeIds = new Set(activeRestaurants().map(r => r.id));
  const ds = dishes.filter(d => d.available && activeIds.has(d.restaurantId) && (d.name + " " + d.description).toLowerCase().includes(q)).slice(0, 6);
  box.innerHTML = (rs.length ? `<h5>RESTAURANTS</h5>${rs.map(r => `<button class="result-item" data-restaurant="${esc(r.id)}"><img src="${esc(r.image)}" alt=""><span>${esc(r.name)}<small>${esc(r.cuisine)} · ★ ${meta(r).rating.toFixed(1)} · ${meta(r).etaLabel}</small></span></button>`).join("")}` : "")
    + (ds.length ? `<h5>DISHES</h5>${ds.map(d => `<button class="result-item" data-restaurant="${esc(d.restaurantId)}" data-item="${esc(d.id)}"><img src="${esc(d.image)}" alt=""><span>${esc(d.name)}<small>${esc(restaurant(d.restaurantId)?.name || "")} · ${money(d.price)}</small></span></button>`).join("")}` : "")
    + (!rs.length && !ds.length ? `<div class="no-results">No matches for “${esc(input.value)}”.</div>` : `<button class="result-item" data-search-go="${input.id}"><span>See all results for “${esc(input.value)}” →</span></button>`);
  box.classList.remove("hidden");
}
function goSearch(q){
  applyPreset("all");
  rFilters.q = q.trim();
  currentPreset = "search";
  showPage("restaurants");
}
function bindSearch(input, box){
  input.addEventListener("input", () => renderSearchResults(input, box));
  input.addEventListener("focus", () => { if (input.value.trim()) renderSearchResults(input, box); });
  input.addEventListener("keydown", e => {
    if (e.key === "Enter"){ e.preventDefault(); hideSearchResults(); input.blur(); goSearch(input.value); }
    if (e.key === "Escape") hideSearchResults();
  });
}

/* --- Favorites & promo --- */
function toggleFav(id){
  const on = !favorites.includes(id);
  favorites = on ? [...favorites, id] : favorites.filter(x => x !== id);
  save();
  $$(`[data-fav="${CSS.escape(id)}"]`).forEach(b => {
    b.classList.remove("on"); void b.offsetWidth;
    b.classList.toggle("on", on); b.textContent = on ? "♥" : "♡";
  });
  updateCounts();
  toast(on ? "♥ Added to favorites" : "Removed from favorites");
  if (currentPage === "restaurants" && rFilters.favorites) renderRestaurants();
  if (currentPage === "account") renderAccount();
}

function applyPromo(code){
  code = String(code || "").trim().toUpperCase();
  if (!PROMO_CODES[code]){
    toast("That promo code isn't valid.");
    const i = $("#promo-input"); if (i){ i.classList.remove("invalid"); void i.offsetWidth; i.classList.add("invalid"); }
    return;
  }
  appliedPromo = code; save();
  toast(`🏷️ ${code} applied — ${PROMO_CODES[code].label}`);
  if (currentPage === "list") renderList();
  if (currentPage === "checkout") renderCheckoutSummary();
}

/* ---------- 7. Admin ---------- */
function renderAdmin(){
  syncOrderStatuses();
  const activeCount = orders.filter(o => !["Completed", "Cancelled"].includes(o.status)).length;
  $("#admin-stats").innerHTML = `
    <div class="stat-card tilt" style="--i:0"><span>Total orders</span><strong>${orders.length}</strong></div>
    <div class="stat-card tilt" style="--i:1"><span>Active orders</span><strong>${activeCount}</strong></div>
    <div class="stat-card tilt" style="--i:2"><span>Sales total</span><strong>${money(orders.reduce((s, o) => s + o.total, 0))}</strong></div>
    <div class="stat-card tilt" style="--i:3"><span>Restaurants / dishes</span><strong>${restaurants.length} / ${dishes.length}</strong></div>`;
  $("#admin-orders-panel").innerHTML = `<div class="panel-heading"><h2>Incoming orders</h2><span>${orders.length} TOTAL</span></div>` + (orders.length ? orders.map(o => `<div class="admin-order"><div class="order-main"><strong>#${String(o.id).slice(-6)} · ${esc(o.name)} · ${esc(o.restaurantName || o.items[0]?.restaurant || "")}</strong><small>${esc(o.method)} · ${esc(o.schedule || "ASAP")} · ${esc(o.payment || "Cash")} · ${esc(o.date)} · ${esc(o.phone)}</small><small>${o.method === "Pickup" ? "Pickup at restaurant" : `${esc(o.address)}, ${esc(o.city)} · Building ${esc(o.buildingNumber)} · Apt ${esc(o.aptNumber)}`}${o.notes ? " · Note: " + esc(o.notes) : ""}</small><small>${o.items.map(i => `${esc(i.name)} ×${i.qty}${i.options ? ` (${esc(i.options)})` : ""}`).join(" · ")}</small></div><strong>${money(o.total)}</strong><select data-order-status="${o.id}" aria-label="Order status">${[...FLOW, "Cancelled"].map(s => `<option ${o.status === s ? "selected" : ""}>${s}</option>`).join("")}</select></div>`).join("") : '<p class="muted">No orders yet.</p>');
  $("#admin-restaurants").innerHTML = restaurants.map(r => { const m = meta(r); return `<div class="admin-entity"><img src="${esc(r.image)}" alt=""><div class="entity-main"><strong>${esc(r.name)}</strong><small>${esc(r.cuisine)} · ${m.etaLabel} · fee ${money(m.fee)} · min ${money(m.minOrder)} · ${m.promo ? esc(m.promo.label) : "no offer"}</small></div><button data-edit-restaurant="${r.id}">Edit</button><button data-toggle-restaurant="${r.id}">${r.active ? "Pause" : "Activate"}</button><button class="danger" data-delete-restaurant="${r.id}">Delete</button></div>`; }).join("");
  $("#dish-restaurant").innerHTML = restaurants.map(r => `<option value="${r.id}">${esc(r.name)}</option>`).join("");
  $("#admin-menu").innerHTML = dishes.map(d => `<div class="admin-entity"><img src="${esc(d.image)}" alt=""><div class="entity-main"><strong>${esc(d.name)}</strong><small>${esc(restaurant(d.restaurantId)?.name || "Unknown")} · ${esc(d.category)} · ${money(d.price)} · ${d.available ? "Available" : "Hidden"}</small></div><button data-edit-dish="${d.id}">Edit</button><button data-toggle-dish="${d.id}">${d.available ? "Hide" : "Show"}</button><button class="danger" data-delete-dish="${d.id}">Delete</button></div>`).join("");
  $$(".admin-tab").forEach(b => b.classList.toggle("active", b.dataset.adminTab === activeAdminTab));
  ["orders", "restaurants", "menu"].forEach(t => $("#admin-" + t + "-panel").classList.toggle("hidden", t !== activeAdminTab));
}

function saveRestaurant(event){
  event.preventDefault();
  const id = $("#restaurant-edit-id").value || "r" + Date.now();
  const old = restaurant(id);
  const promo = $("#restaurant-promo").value;
  const obj = {
    id, name: $("#restaurant-name").value.trim(), cuisine: $("#restaurant-cuisine").value.trim(),
    image: $("#restaurant-image").value.trim(), description: $("#restaurant-description").value.trim(),
    active: old ? old.active : true,
    eta: num($("#restaurant-eta").value) ?? undefined,
    deliveryFee: num($("#restaurant-fee").value) ?? undefined,
    minOrder: num($("#restaurant-min").value) ?? undefined,
    promo: promo === "auto" ? undefined : promo
  };
  if (old) restaurants = restaurants.map(r => r.id === id ? obj : r); else restaurants.push(obj);
  event.target.reset(); $("#restaurant-edit-id").value = ""; save(); renderAdmin(); toast("Restaurant saved");
}

function saveDish(event){
  event.preventDefault();
  const id = $("#dish-edit-id").value || "d" + Date.now();
  const old = dish(id);
  const obj = {id, restaurantId: $("#dish-restaurant").value, name: $("#dish-name").value.trim(), category: $("#dish-category").value, price: Number($("#dish-price").value), image: $("#dish-image").value.trim(), description: $("#dish-description").value.trim(), available: old ? old.available : true};
  if (old) dishes = dishes.map(d => d.id === id ? obj : d); else dishes.push(obj);
  event.target.reset(); $("#dish-edit-id").value = ""; save(); renderAdmin(); toast("Menu item saved");
}

function adminAction(target){
  const id = target.dataset.editRestaurant;
  if (id){
    const r = restaurant(id);
    activeAdminTab = "restaurants"; renderAdmin();
    $("#restaurant-edit-id").value = r.id; $("#restaurant-name").value = r.name; $("#restaurant-cuisine").value = r.cuisine;
    $("#restaurant-image").value = r.image; $("#restaurant-description").value = r.description;
    $("#restaurant-eta").value = r.eta ?? ""; $("#restaurant-fee").value = r.deliveryFee ?? ""; $("#restaurant-min").value = r.minOrder ?? "";
    $("#restaurant-promo").value = r.promo || "auto";
    $("#restaurant-form").scrollIntoView({behavior: "smooth", block: "center"});
    return;
  }
  const did = target.dataset.editDish;
  if (did){
    const d = dish(did);
    activeAdminTab = "menu"; renderAdmin();
    $("#dish-edit-id").value = d.id; $("#dish-restaurant").value = d.restaurantId; $("#dish-name").value = d.name;
    $("#dish-category").value = d.category; $("#dish-price").value = d.price; $("#dish-image").value = d.image; $("#dish-description").value = d.description;
    $("#dish-form").scrollIntoView({behavior: "smooth", block: "center"});
    return;
  }
  if (target.dataset.toggleRestaurant){ const r = restaurant(target.dataset.toggleRestaurant); r.active = !r.active; save(); renderAdmin(); return; }
  if (target.dataset.deleteRestaurant){
    const rid = target.dataset.deleteRestaurant;
    if (confirm("Delete this restaurant and all its dishes?")){
      restaurants = restaurants.filter(r => r.id !== rid);
      dishes = dishes.filter(d => d.restaurantId !== rid);
      favorites = favorites.filter(f => f !== rid);
      if (cart.restaurantId === rid) cart = {restaurantId: null, lines: []};
      save(); renderAdmin(); updateCounts();
    }
    return;
  }
  if (target.dataset.toggleDish){ const d = dish(target.dataset.toggleDish); if (d) d.available = !d.available; save(); renderAdmin(); return; }
  if (target.dataset.deleteDish){
    if (confirm("Delete this menu item?")){
      const delId = target.dataset.deleteDish;
      dishes = dishes.filter(d => d.id !== delId);
      cart.lines = cart.lines.filter(l => l.dishId !== delId);
      if (!cart.lines.length) cart.restaurantId = null;
      save(); renderAdmin(); updateCounts();
    }
    return;
  }
}

/* ---------- 8. Events ---------- */
document.addEventListener("click", event => {
  if (!event.target.closest(".search-box")) hideSearchResults();
  const b = event.target.closest("button, a[data-page], [data-restaurant], [data-item], [data-close]");
  if (!b) return;
  if (b.tagName === "A") event.preventDefault();
  const ds = b.dataset;

  if ("close" in ds){ closeOverlays(); return; }
  if (ds.open){ openOverlay(ds.open); return; }
  if (ds.page){ showPage(ds.page, ds.preset); return; }
  if (ds.mode){ setMode(ds.mode); if (b.classList.contains("address-option")) renderAddressModal(); return; }
  if (ds.fav){ toggleFav(ds.fav); return; }
  if (ds.add){ addToCart(ds.add, b); return; }
  if (ds.reorder){ reorder(ds.reorder); return; }
  if (ds.restaurant){
    selectedRestaurant = ds.restaurant;
    localStorage.setItem(STORAGE_PREFIX + "selectedRestaurant", selectedRestaurant);
    if ($("#search")) $("#search").value = "";
    showPage("menu");
    if (ds.item) setTimeout(() => openItem(ds.item), 350);
    return;
  }
  if (ds.item){ openItem(ds.item); return; }
  if (ds.cuisine){ applyPreset("cuisine:" + ds.cuisine); if (ds.cuisine === "All") currentPreset = "all"; showPage("restaurants"); return; }
  if (ds.qty){ setQty(ds.qty, Number(ds.change)); return; }
  if (ds.remove){ removeItem(ds.remove); return; }
  if ("goCheckout" in ds){ goCheckout(); return; }
  if (ds.summaryAction === "checkout"){ goCheckout(); return; }
  if (ds.summaryAction === "submit"){ $("#checkout-form").requestSubmit(); return; }
  if ("clearCart" in ds){ if (confirm("Remove everything from your cart?")){ cart = {restaurantId: null, lines: []}; appliedPromo = null; afterCartChange(); } return; }
  if (ds.scrollTo){ document.getElementById(ds.scrollTo)?.scrollIntoView({behavior: reduceMotion ? "auto" : "smooth", block: "start"}); return; }
  if (ds.railScroll){ const [id, dir] = ds.railScroll.split(":"); const el = document.getElementById(id); el?.scrollBy({left: Number(dir) * el.clientWidth * 0.8, behavior: "smooth"}); return; }
  if (ds.promo){ goPromo(promoIndex + Number(ds.promo)); startPromoAutoplay(); return; }
  if (ds.promoDot){ goPromo(Number(ds.promoDot)); startPromoAutoplay(); return; }
  if (ds.copyCode){ applyPromo(ds.copyCode); try{ navigator.clipboard?.writeText(ds.copyCode); }catch{} return; }
  if ("applyPromo" in ds){ applyPromo($("#promo-input")?.value); return; }
  if ("removePromo" in ds){ appliedPromo = null; save(); rerenderCurrent(); if (currentPage === "checkout") renderCheckoutSummary(); return; }
  if (ds.searchGo){ goSearch($("#" + ds.searchGo).value); return; }
  if ("resetFilters" in ds){ applyPreset("all"); renderRestaurants(); return; }
  if (ds.clearFilter){ const k = ds.clearFilter; rFilters[k] = k === "cuisine" ? "All" : k === "q" ? "" : false; renderRestaurants(); return; }
  if (ds.tip !== undefined){ tip = Number(ds.tip); save(); $$("#tip-row button").forEach(x => x.classList.toggle("active", x === b)); renderCheckoutSummary(); return; }
  if (ds.fillAddress){ selectAddress(ds.fillAddress); fillAddressFields(selectedAddress()); renderCheckout(); return; }
  if (ds.selectAddress){ selectAddress(ds.selectAddress); if (!$("#address-modal").classList.contains("hidden")) closeOverlays(); if (currentPage === "account") renderAccount(); return; }
  if (ds.delAddress){ addresses = addresses.filter(a => a.id !== ds.delAddress); if (selectedAddressId === ds.delAddress) selectedAddressId = addresses[0]?.id || null; save(); updateAddressLabel(); renderAccount(); return; }
  if (ds.addrLabel){ $("#addr-label").value = ds.addrLabel; $$("[data-addr-label]").forEach(x => x.classList.toggle("active", x === b)); return; }
  if ("togglePro" in ds){ profile.pro = !profile.pro; save(); renderAccount(); toast(profile.pro ? "👑 Welcome to Akelny Pro — free delivery unlocked" : "Akelny Pro cancelled"); if (profile.pro) Akelny3D.burst(90); return; }
  if ("resetDemo" in ds){ if (confirm("Reset all demo data (orders, cart, favorites, addresses, admin edits)?")){ Object.keys(localStorage).filter(k => k.startsWith(STORAGE_PREFIX)).forEach(k => localStorage.removeItem(k)); location.reload(); } return; }
  if (ds.track){ trackingOrderId = Number(ds.track); showPage("success"); return; }
  if (ds.rate){ const [oid, n] = ds.rate.split(":"); const o = orders.find(x => String(x.id) === oid); if (o){ o.rating = Number(n); save(); renderOrders(); toast("Thanks for rating your order! ⭐"); } return; }
  if (ds.ordersTab){ ordersTab = ds.ordersTab; renderOrders(); return; }
  if (ds.itemQty){ itemState.qty = Math.max(1, Math.min(20, itemState.qty + Number(ds.itemQty))); updateItemButton(); return; }
  if ("itemAdd" in ds){
    const img = $("#item-modal .item-hero img");
    const st = {...itemState, note: $("#item-note").value};
    if (addLine(st.dishId, st, img)) closeOverlays();
    return;
  }
  if (ds.adminTab){ activeAdminTab = ds.adminTab; renderAdmin(); return; }
  adminAction(b);
});

document.addEventListener("change", event => {
  const t = event.target;
  if (t.matches("[data-order-status]")){
    const o = orders.find(x => String(x.id) === t.dataset.orderStatus);
    if (o){ o.status = t.value; o.manual = true; save(); renderAdmin(); toast("Order status updated"); }
  }
  if (t.name === "rsort"){ rFilters.sort = t.value; renderRestaurants(); }
  if (t.dataset.rfilter){ rFilters[t.dataset.rfilter] = t.checked; renderRestaurants(); }
  if (t.name === "item-size" && itemState){ itemState.size = t.value; updateItemButton(); }
  if (t.dataset.itemAddon && itemState){
    const id = t.dataset.itemAddon;
    itemState.addons = t.checked ? [...itemState.addons, id] : itemState.addons.filter(a => a !== id);
    updateItemButton();
  }
  if (t.name === "when") $("#schedule-time").classList.toggle("hidden", t.value !== "schedule");
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeOverlays();
  if (e.key === "Enter" && e.target.id === "promo-input"){ e.preventDefault(); applyPromo(e.target.value); }
});
document.addEventListener("input", e => {
  if (e.target.matches("#checkout-form .invalid") && e.target.value.trim()) e.target.classList.remove("invalid");
});

$("#search").addEventListener("input", renderMenu);
$("#sort").addEventListener("change", renderMenu);
$("#restaurant-search").addEventListener("input", e => { rFilters.q = e.target.value; renderRestaurants(); });
$("#checkout-form").addEventListener("submit", placeOrder);
$("#restaurant-form").addEventListener("submit", saveRestaurant);
$("#dish-form").addEventListener("submit", saveDish);
$("#profile-form").addEventListener("submit", e => {
  e.preventDefault();
  profile.name = $("#profile-name").value.trim(); profile.phone = $("#profile-phone").value.trim();
  save(); toast("Profile saved");
});
$("#address-form").addEventListener("submit", e => {
  e.preventDefault();
  const a = {id: "a" + Date.now(), label: $("#addr-label").value, building: $("#addr-building").value.trim(), apt: $("#addr-apt").value.trim(), street: $("#addr-street").value.trim(), city: $("#addr-city").value.trim()};
  addresses.push(a); e.target.reset(); $("#addr-label").value = "Home";
  $$("[data-addr-label]").forEach(x => x.classList.toggle("active", x.dataset.addrLabel === "Home"));
  closeOverlays();
  selectAddress(a.id);
  if (currentPage === "account") renderAccount();
});
bindSearch($("#global-search"), $("#global-results"));
bindSearch($("#hero-search"), $("#hero-results"));
$("#promo-carousel").addEventListener("pointerenter", () => { promoHover = true; });
$("#promo-carousel").addEventListener("pointerleave", () => { promoHover = false; });

/* ---------- 9. Motion & interaction ---------- */
function bumpCart(){
  const pill = $(".cart-pill"); if (!pill) return;
  pill.classList.remove("bump"); void pill.offsetWidth; pill.classList.add("bump");
}

// Clone the dish photo and arc it into the cart button.
function flyToCart(img){
  const target = $(".cart-pill");
  if (!img || !target || reduceMotion || !img.animate){ bumpCart(); return; }
  const a = img.getBoundingClientRect(), b = target.getBoundingClientRect();
  if (!a.width){ bumpCart(); return; }
  const clone = img.cloneNode();
  clone.className = "fly-clone"; clone.removeAttribute("loading"); clone.style.animation = "none";
  Object.assign(clone.style, {left: a.left + "px", top: a.top + "px", width: a.width + "px", height: a.height + "px"});
  document.body.appendChild(clone);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + b.height / 2 - (a.top + a.height / 2);
  clone.animate([
    {transform: "translate(0,0) scale(1) rotate(0deg)", opacity: 1},
    {transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 90}px) scale(.45) rotate(-14deg)`, opacity: 1, offset: 0.55},
    {transform: `translate(${dx}px, ${dy}px) scale(.05) rotate(25deg)`, opacity: 0.4}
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
  const list = activeRestaurants();
  const values = {
    restaurants: list.length,
    dishes: dishes.filter(d => d.available).length,
    offers: list.filter(r => meta(r).promo).length
  };
  $$("[data-count]").forEach(el => animateCount(el, values[el.dataset.count] ?? 0));
}

function initMotion(){
  const progress = $("#scroll-progress"), header = $(".site-header");
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    header.classList.toggle("scrolled", window.scrollY > 10);
  };
  window.addEventListener("scroll", onScroll, {passive: true}); onScroll();

  const reveals = $$(".reveal");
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
    card.style.setProperty("--ry", ((px - 0.5) * 10).toFixed(2) + "deg");
    card.style.setProperty("--rx", ((0.5 - py) * 8).toFixed(2) + "deg");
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
/* ---------- 10. Three.js / WebGL ---------- */
const Akelny3D = (() => {
  const api = {burst(){}, setHeroActive(){}};
  const heroVisual = document.getElementById("hero-visual");
  if (!window.THREE){
    heroVisual?.classList.add("no-webgl");
    console.info("three.js not loaded — showing CSS fallback.");
    return api;
  }
  const T = window.THREE;
  // Brand palette: deep green, gold, cream
  const PALETTE = [0x0e4b3a, 0x1f6b54, 0xd7b96e, 0xb39b5e, 0x9cc3a9, 0xe8c77c];
  const HERO_SPARKS = [0xd7b96e, 0xf1e4bc, 0xffffff, 0x9cc3a9, 0xe8c77c];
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
    const band = new T.Mesh(new T.CylinderGeometry(0.345, 0.315, 0.3, 32), mat(0x0e4b3a, 0.35));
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
    const goldL = new T.PointLight(0xd7b96e, 1.5, 20); goldL.position.set(-5, -1, 3); scene.add(goldL);
    const warm = new T.PointLight(0xffe2a8, 1.2, 20); warm.position.set(5, -3, 2); scene.add(warm);
    const rim = new T.PointLight(0x5fbf98, 1.4, 20); rim.position.set(0, 4, -4); scene.add(rim);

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
      col.setHex(pick(HERO_SPARKS)); sCol.set([col.r, col.g, col.b], i * 3);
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
    const pl = new T.PointLight(0xd7b96e, 1.0, 40); pl.position.set(-8, -4, 4); scene.add(pl);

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
    const points = new T.Points(pGeo, new T.PointsMaterial({size: 0.13, map: dotTexture(), vertexColors: true, transparent: true, opacity: 0.6, depthWrite: false}));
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
        ? new T.MeshBasicMaterial({color, wireframe: true, transparent: true, opacity: 0.28})
        : new T.MeshStandardMaterial({color, roughness: 0.35, metalness: 0.2, flatShading: true, transparent: true, opacity: 0.45});
      const m = new T.Mesh(geos[i % geos.length], material);
      m.position.set(rand(-11, 11), rand(-14, 10), rand(-7, -2));
      m.userData = {baseY: m.position.y, phase: rand(0, 6), spin: new T.Vector3(rand(-0.4, 0.4), rand(-0.4, 0.4), 0)};
      scene.add(m); shapes.push(m);
    }

    // Confetti pieces (spawned by burst())
    const confGeo = new T.PlaneGeometry(0.16, 0.08);
    const confMats = [0x0e4b3a, 0xd7b96e, 0x1f6b54, 0xb39b5e, 0xe8c77c, 0x9cc3a9].map(color => new T.MeshBasicMaterial({color, side: T.DoubleSide}));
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
syncModeUI();
startPromoAutoplay();
updateCounts();
showPage("welcome");
