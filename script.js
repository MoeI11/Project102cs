/* ==========================================================================
   Akelny — food delivery front-end (student project demo)
   --------------------------------------------------------------------------
   1. Helpers
   2. Seed data (restaurants, menus, deals, burger builder)
   3. Menu options, offers, promo codes, rewards
   4. State & storage
   5. Pricing
   6. Templates
   7. Pages (home, browse, restaurant, deals, rewards, checkout,
      tracking, orders, account, admin)
   8. Bag, item sheet, address sheet, dialogs
   9. Router + page transitions
  10. Events
  11. 3D (three.js): food models, thumbnails, stages, delivery map, wipe
  12. Boot
   ========================================================================== */
"use strict";

/* ---------- 1. Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
const money = n => "$" + (Math.round(Number(n || 0) * 100) / 100).toFixed(2);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const icon = (name, cls = "") => `<svg class="i ${cls}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const TAX_RATE = 0.08;
const POINTS_PER_DOLLAR = 10;

function hash(s){ let h = 2166136261; for (const c of String(s)){ h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } return h; }
function num(v){ return (v === "" || v == null || isNaN(Number(v))) ? null : Number(v); }
function initials(name){ return String(name).replace(/[^A-Za-z\s]/g, "").split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join("") || "A"; }
function uid(p){ return p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

/* ---------- 2. Seed data ---------- */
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

// Brand tile colour + signature 3D model for each restaurant
const BRAND = {
  r1: {color: "#F6C344", sig: "burger:double"},
  r2: {color: "#EF6A4C", sig: "pasta"},
  r3: {color: "#7FC4E8", sig: "sushi:salmon"},
  r4: {color: "#8CCB7E", sig: "bowl:avocado"},
  r5: {color: "#F38B6E", sig: "burger:beef"},
  r6: {color: "#F59A3E", sig: "bucket"},
  r7: {color: "#4FB3A5", sig: "pizza:pepperoni"},
  r8: {color: "#9ED9C3", sig: "iced:caramel"},
  r9: {color: "#E77FA8", sig: "pizza:cheese"},
  r10: {color: "#E9C58F", sig: "burger:smoky"},
  r11: {color: "#B6D86B", sig: "sub:bmt"},
  r12: {color: "#C9A2E6", sig: "donut:chocolate"}
};
const TILE_COLORS = ["#F6C344", "#EF6A4C", "#7FC4E8", "#8CCB7E", "#F38B6E", "#F59A3E", "#4FB3A5", "#9ED9C3", "#E77FA8", "#E9C58F", "#B6D86B", "#C9A2E6"];

const BUILDER_DISH = {
  id: "build", restaurantId: "r1", name: "Build-your-own burger", category: "Main Dishes", price: 7.5,
  description: "Choose your bun, patty, cheese, toppings and sauce. Stacked to order.", image: "", available: true, builder: true
};

const DEALS = [
  {id: "deal1", restaurantId: "r1", name: "Club combo for two", price: 29.9, was: 38, combo: "burger", description: "2 Club Classics, 2 Golden Hour Fries and 2 drinks."},
  {id: "deal2", restaurantId: "r5", name: "Family burger box", price: 34, was: 44.5, combo: "burger", description: "4 burgers, 2 large fries, 10 nuggets and 4 drinks."},
  {id: "deal3", restaurantId: "r6", name: "Bucket night", price: 22, was: 29, combo: "bucket", description: "Original bucket, 2 sides and a 1.5L drink."},
  {id: "deal4", restaurantId: "r7", name: "Two medium pizzas", price: 21, was: 28, combo: "pizza", description: "Any two medium pizzas with garlic bread."},
  {id: "deal5", restaurantId: "r9", name: "Pan pizza feast", price: 26, was: 33, combo: "pizza", description: "Large pan pizza, cheesy bites and 2 drinks."},
  {id: "deal6", restaurantId: "r8", name: "Coffee & muffin", price: 8, was: 9.5, combo: "coffee", description: "Any regular latte with a blueberry muffin."},
  {id: "deal7", restaurantId: "r12", name: "Half dozen donuts", price: 11, was: 15, combo: "donut", description: "6 glazed and chocolate donuts."},
  {id: "deal8", restaurantId: "r10", name: "Flame-grilled duo", price: 19.5, was: 25, combo: "burger", description: "2 flame-grilled burgers, onion rings and 2 shakes."}
].map(d => ({...d, category: "Deals", image: "", available: true}));

const SEED_RESTAURANTS = [...starterRestaurants, ...extraRestaurants].map(r => ({...r, color: BRAND[r.id]?.color}));
const SEED_DISHES = [...starterDishes, ...extraDishRows, BUILDER_DISH, ...DEALS];

const CATEGORIES = ["Deals", "Main Dishes", "Appetizers", "Desserts", "Drinks"];

const CUISINES = [
  {name: "Burgers", model: "burger:beef", match: /burger/},
  {name: "Pizza", model: "pizza:pepperoni", match: /pizza/},
  {name: "Chicken", model: "bucket", match: /chicken/},
  {name: "Coffee", model: "coffee:hot", match: /coffee|espresso/},
  {name: "Sushi", model: "sushi:salmon", match: /sushi|japanese/},
  {name: "Pasta", model: "pasta", match: /pasta|italian/},
  {name: "Healthy", model: "bowl:avocado", match: /healthy|salad|bowl/},
  {name: "Sandwiches", model: "sub:bmt", match: /sandwich|\bsubs?\b/},
  {name: "Desserts", model: "donut:glazed", match: /donut|dessert|bakery|sweet/}
];

/* --- Which 3D model represents a dish (keyword based, works for admin-added dishes too) --- */
function modelOf(d){
  if (d.builder) return "burger:build";
  if (d.category === "Deals") return "combo:" + (d.combo || "burger");
  const n = d.name.toLowerCase();
  const t = re => re.test(n);
  if (t(/shake/)) return "shake:" + (t(/straw/) ? "strawberry" : t(/choc/) ? "chocolate" : "vanilla");
  if (t(/latte|coffee|cappuccino|matcha|espresso/)) return t(/iced/) ? "iced:" + (t(/matcha/) ? "matcha" : t(/caramel/) ? "caramel" : "coffee") : "coffee:hot";
  if (t(/juice|lemonade|lemon drink|iced tea|pepsi|cola|soda|water/)) return "soda:" + (t(/pepsi|cola/) ? "cola" : t(/tea/) ? "tea" : t(/juice|orange/) ? "orange" : "lemon");
  if (t(/donut/)) return "donut:" + (t(/choc/) ? "chocolate" : t(/pink|straw/) ? "pink" : "glazed");
  if (t(/cookie/)) return "cookie";
  if (t(/muffin/)) return "muffin";
  if (t(/brownie|lava|sweet finish|pie|cake/)) return "cake:" + (t(/pie/) ? "pie" : "brownie");
  if (t(/sundae|yogurt|tiramisu|ice cream/)) return "sundae:" + (t(/yogurt/) ? "berry" : t(/tiramisu/) ? "tiramisu" : "chocolate");
  if (t(/onion rings/)) return "rings";
  if (t(/fries|hash brown/)) return "fries:" + (t(/loaded/) ? "loaded" : t(/hash/) ? "hash" : "plain");
  if (t(/bucket/)) return "bucket";
  if (t(/wings|drumstick/)) return "wings";
  if (t(/nugget|popcorn chicken|tenders/)) return "nuggets";
  if (t(/pizza|margherita/)) return "pizza:" + (t(/pepperoni/) ? "pepperoni" : t(/bbq/) ? "bbq" : t(/four cheese|pan|cheese/) ? "cheese" : "margherita");
  if (t(/garlic bread|cheesy bites|cinnamon|breadstick/)) return "bread:" + (t(/cinnamon/) ? "cinnamon" : "garlic");
  if (t(/roll|sushi|maki/)) return "sushi:" + (t(/shrimp|tempura/) ? "shrimp" : "salmon");
  if (t(/alfredo|pasta|spaghetti|penne/)) return "pasta";
  if (t(/\bsub\b|b\.m\.t|delite|wrap/)) return "sub:" + (t(/teriyaki/) ? "teriyaki" : t(/veggie/) ? "veggie" : "bmt");
  if (t(/edamame/)) return "bowl:edamame";
  if (t(/bowl|salad|coleslaw|slaw/)) return "bowl:" + (t(/slaw/) ? "slaw" : "avocado");
  if (t(/chick|chicken burger|chicken sandwich/)) return "burger:chicken";
  if (t(/burger|whopper|classic|smoky|big mac/)) return "burger:" + (t(/smoky|whopper|flame/) ? "smoky" : t(/big mac|club classic|double/) ? "double" : "beef");
  return {"Drinks": "soda:cola", "Desserts": "cake:brownie", "Appetizers": "fries:plain"}[d.category] || "burger:beef";
}
const kindOf = d => modelOf(d).split(":")[0];

function restaurantModel(r){
  if (BRAND[r.id]) return BRAND[r.id].sig;
  const c = (r.cuisine + " " + r.name).toLowerCase();
  const hit = CUISINES.find(x => x.match.test(c));
  return hit ? hit.model : "burger:beef";
}
function restaurantColor(r){ return r.color || TILE_COLORS[hash(r.id) % TILE_COLORS.length]; }

/* --- Sample nutrition & tags --- */
const KCAL = {burger: 640, fries: 380, rings: 410, pizza: 1080, bread: 340, bucket: 1550, nuggets: 420, wings: 520, shake: 540, coffee: 140, iced: 190, soda: 160, donut: 260, cookie: 220, muffin: 420, cake: 470, sundae: 340, sushi: 320, pasta: 780, bowl: 430, sub: 480, combo: 1380};
const VEG_KINDS = ["fries", "rings", "bread", "shake", "coffee", "iced", "soda", "donut", "cookie", "muffin", "cake", "sundae", "pasta"];
function dishInfo(d){
  const m = modelOf(d), kind = m.split(":")[0], v = m.split(":")[1];
  const base = KCAL[kind] || 450;
  const kcal = num(d.kcal) ?? Math.round((base + (hash(d.id) % 120) - 60) / 10) * 10 + (v === "double" ? 220 : 0);
  const veg = d.veg ?? (VEG_KINDS.includes(kind) || ["margherita", "cheese", "avocado", "edamame", "slaw", "veggie"].includes(v));
  const spicy = /spicy|hot|jalape|chili|bbq/.test((d.name + " " + d.description).toLowerCase());
  return {model: m, kind, kcal, veg, spicy};
}

/* ---------- 3. Menu options, offers, promo codes, rewards ---------- */
const opt = (id, label, price = 0, def = false) => ({id, label, price, def});
const DRINK_CHOICES = [opt("cola", "Cola"), opt("orange", "Orange juice"), opt("lemonade", "Lemonade"), opt("water", "Water")];
const G = {
  meal: {id: "meal", title: "Make it a meal", type: "one", options: [opt("none", "Just the item"), opt("meal", "Meal · fries & drink", 3.5), opt("large", "Large meal · large fries & drink", 4.75)]},
  mealDrink: {id: "drink", title: "Meal drink", type: "one", showIf: ["meal", ["meal", "large"]], options: DRINK_CHOICES},
  burgerExtras: {id: "extras", title: "Extras", type: "many", max: 4, options: [opt("cheese", "Extra cheese", 1), opt("patty", "Extra patty", 3), opt("jalapeno", "Jalapeños", 0.5), opt("bacon", "Beef bacon", 1.5), opt("egg", "Fried egg", 1)]},
  remove: {id: "remove", title: "Remove", type: "many", options: [opt("onion", "No onion"), opt("pickles", "No pickles"), opt("tomato", "No tomato"), opt("sauce", "No sauce")]},
  subExtras: {id: "extras", title: "Extras", type: "many", options: [opt("cheese", "Extra cheese", 1), opt("meat", "Double meat", 3), opt("avocado", "Avocado", 1.5)]},
  dips: {id: "dips", title: "Dipping sauces", type: "many", max: 2, options: [opt("ketchup", "Ketchup"), opt("garlic", "Garlic mayo"), opt("bbq", "BBQ"), opt("chili", "Sweet chili"), opt("ranch", "Ranch")]},
  sideSize: {id: "size", title: "Size", type: "one", options: [opt("regular", "Regular"), opt("large", "Large", 1.5)]},
  pizzaSize: {id: "size", title: "Size", type: "one", options: [opt("medium", "Medium · 8 slices"), opt("large", "Large · 10 slices", 4), opt("family", "Family · 12 slices", 7)]},
  crust: {id: "crust", title: "Crust", type: "one", options: [opt("classic", "Classic"), opt("thin", "Thin & crispy"), opt("stuffed", "Cheese-stuffed", 2)]},
  drinkSize: {id: "size", title: "Size", type: "one", options: [opt("regular", "Regular"), opt("large", "Large", 1)]},
  ice: {id: "ice", title: "Ice", type: "one", options: [opt("regular", "Regular ice"), opt("light", "Light ice"), opt("none", "No ice")]},
  milk: {id: "milk", title: "Milk", type: "one", options: [opt("whole", "Whole"), opt("skimmed", "Skimmed"), opt("oat", "Oat", 0.6), opt("almond", "Almond", 0.6)]},
  coffeeAdd: {id: "add", title: "Add-ons", type: "many", options: [opt("shot", "Extra shot", 0.8), opt("vanilla", "Vanilla syrup", 0.5), opt("caramel", "Caramel drizzle", 0.5)]},
  dessertAdd: {id: "add", title: "Extras", type: "many", options: [opt("scoop", "Extra scoop", 1.5), opt("choc", "Chocolate sauce", 0.5), opt("nuts", "Crushed nuts", 0.75)]},
  sushiPieces: {id: "pieces", title: "Pieces", type: "one", options: [opt("6", "6 pieces"), opt("12", "12 pieces", 6)]},
  sushiAdd: {id: "add", title: "On the side", type: "many", options: [opt("wasabi", "Extra wasabi"), opt("ginger", "Pickled ginger"), opt("soy", "Low-sodium soy")]},
  protein: {id: "protein", title: "Add protein", type: "one", options: [opt("none", "No thanks"), opt("chicken", "Grilled chicken", 3), opt("salmon", "Salmon", 4), opt("tofu", "Tofu", 2)]},
  comboDrinks: {id: "drinks", title: "Drinks", type: "one", options: [opt("cola", "Cola"), opt("lemonade", "Lemonade"), opt("tea", "Iced tea")]},
  // burger builder
  bun: {id: "bun", title: "Bun", type: "one", options: [opt("brioche", "Brioche"), opt("sesame", "Sesame"), opt("potato", "Potato")]},
  patty: {id: "patty", title: "Patty", type: "one", options: [opt("beef", "Beef"), opt("chicken", "Crispy chicken")]},
  patties: {id: "patties", title: "How many", type: "one", options: [opt("1", "Single"), opt("2", "Double", 3), opt("3", "Triple", 5.5)]},
  cheese: {id: "cheese", title: "Cheese", type: "one", options: [opt("1", "Cheddar", 0, true), opt("0", "No cheese"), opt("2", "Double cheddar", 0.8)]},
  toppings: {id: "toppings", title: "Toppings", type: "many", options: [opt("lettuce", "Lettuce", 0, true), opt("tomato", "Tomato", 0, true), opt("onion", "Red onion"), opt("pickles", "Pickles", 0, true), opt("jalapeno", "Jalapeños", 0.5), opt("bacon", "Beef bacon", 1.5)]},
  sauce: {id: "sauce", title: "Sauce", type: "one", options: [opt("house", "House sauce"), opt("bbq", "Smoky BBQ"), opt("garlic", "Garlic mayo"), opt("spicy", "Spicy mayo"), opt("none", "No sauce")]}
};
const BUILDER_GROUPS = [G.bun, G.patty, G.patties, G.cheese, G.toppings, G.sauce];

function groupsFor(d){
  if (d.builder) return BUILDER_GROUPS;
  const [kind, v] = modelOf(d).split(":");
  switch (kind){
    case "burger": return [G.meal, G.mealDrink, G.burgerExtras, G.remove];
    case "sub": return [G.meal, G.mealDrink, G.subExtras, G.remove];
    case "bucket": case "nuggets": case "wings": case "bread": return [G.dips];
    case "fries": case "rings": return [G.sideSize, G.dips];
    case "pizza": return [G.pizzaSize, G.crust];
    case "soda": return [G.drinkSize, G.ice];
    case "shake": return [G.drinkSize];
    case "coffee": return [G.drinkSize, G.milk, G.coffeeAdd];
    case "iced": return [G.drinkSize, G.milk, G.ice, G.coffeeAdd];
    case "cake": case "sundae": return [G.dessertAdd];
    case "sushi": return [G.sushiPieces, G.sushiAdd];
    case "pasta": case "bowl": return v === "slaw" || v === "edamame" ? [] : [G.protein];
    case "combo": return [G.comboDrinks];
    default: return [];
  }
}
function defaultSel(d){
  const sel = {};
  groupsFor(d).forEach(g => {
    if (g.type === "one") sel[g.id] = [(g.options.find(o => o.def) || g.options[0]).id];
    else sel[g.id] = g.options.filter(o => o.def).map(o => o.id);
  });
  return sel;
}
function groupVisible(g, sel){ return !g.showIf || (sel[g.showIf[0]] || []).some(x => g.showIf[1].includes(x)); }

// Restaurant offers shown on cards and applied automatically
const OFFERS = {
  freedel: {type: "freedel", label: "Free delivery"},
  pct10: {type: "pct", value: 10, label: "10% off"},
  pct20: {type: "pct", value: 20, label: "20% off"}
};
const PROMO_CODES = {
  AKELNY20: {label: "20% off, up to $8", min: 15, calc: sub => Math.min(sub * 0.2, 8)},
  WELCOME5: {label: "$5 off orders over $20", min: 20, calc: () => 5},
  FREEDEL: {label: "Free delivery", freeDelivery: true, calc: () => 0}
};
const REWARDS = [
  {id: "rw-drink", title: "Free drink", note: "Up to $3 off", pts: 200, value: 3, model: "soda:cola"},
  {id: "rw-del", title: "Free delivery", note: "On your next order", pts: 250, freeDelivery: true, model: "combo:burger"},
  {id: "rw-fries", title: "Free fries", note: "Up to $4.50 off", pts: 300, value: 4.5, model: "fries:plain"},
  {id: "rw-dessert", title: "Free dessert", note: "Up to $6 off", pts: 450, value: 6, model: "donut:pink"},
  {id: "rw-burger", title: "Free burger", note: "Up to $12 off orders over $20", pts: 900, value: 12, min: 20, model: "burger:double"}
];
const TIERS = [{name: "Bronze", at: 0}, {name: "Silver", at: 1000}, {name: "Gold", at: 2500}, {name: "Platinum", at: 5000}];

const FLOW = ["Received", "Preparing", "On the way", "Completed"];
const STAGE_SECONDS = [0, 15, 40, 90]; // demo speed: "delivered" about 90 seconds after ordering
const RIDERS = ["Omar", "Youssef", "Mariam", "Karim", "Salma", "Hassan"];

/* ---------- 4. State & storage ---------- */
const STORE_KEY = "akelny_v3_state";
const DEFAULT_STATE = () => ({
  restaurants: SEED_RESTAURANTS.map(r => ({...r})),
  dishes: SEED_DISHES.map(d => ({...d})),
  orders: [],
  bag: {rid: null, lines: []},          // lines: {key, dishId, qty, sel, note}
  favs: [],
  addresses: [],
  addrId: null,
  profile: {name: "", phone: "", pro: false},
  mode: "Delivery",
  promo: null,
  reward: null,
  tip: 1,
  points: 350,
  lifetime: 350,
  pointsLog: [{text: "Welcome bonus", pts: 350, date: new Date().toLocaleDateString()}]
});

function loadState(){
  const base = DEFAULT_STATE();
  try{
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    if (!saved || typeof saved !== "object") return base;
    const s = {...base, ...saved};
    // add any new seed restaurants/dishes without overwriting admin edits
    SEED_RESTAURANTS.forEach(r => { if (!s.restaurants.some(x => x.id === r.id)) s.restaurants.push({...r}); });
    SEED_DISHES.forEach(d => { if (!s.dishes.some(x => x.id === d.id)) s.dishes.push({...d}); });
    if (!s.bag || !Array.isArray(s.bag.lines)) s.bag = {rid: null, lines: []};
    if (!s.profile) s.profile = base.profile;
    return s;
  } catch { return base; }
}
let S = loadState();
function save(){ try{ localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch {} }

const restaurant = id => S.restaurants.find(r => r.id === id);
const dish = id => S.dishes.find(d => d.id === id);
const liveRestaurants = () => S.restaurants.filter(r => r.active);
const menuOf = rid => S.dishes.filter(d => d.restaurantId === rid && d.available);
const selectedAddress = () => S.addresses.find(a => a.id === S.addrId) || null;

/* Sample delivery data per restaurant: deterministic, overridable in Admin */
function meta(r){
  const h = hash(r.id);
  const autoOffer = ["pct20", "freedel", null, "pct10", null, null][h % 6];
  const offerKey = (r.offer === undefined || r.offer === "auto") ? autoOffer : (r.offer === "none" ? null : r.offer);
  const baseRating = 4.1 + (h % 9) / 10, baseCount = 120 + (h % 900);
  const rated = S.orders.filter(o => o.rid === r.id && o.rating);
  const rating = (baseRating * baseCount + rated.reduce((s, o) => s + o.rating, 0)) / (baseCount + rated.length);
  const eta = num(r.eta) ?? 15 + (h % 6) * 5;
  return {
    rating, count: baseCount + rated.length, eta, etaLabel: `${eta}–${eta + 10} min`,
    fee: num(r.fee) ?? [0.99, 1.49, 1.99, 2.49, 0][(h >> 3) % 5],
    min: num(r.min) ?? [5, 8, 10, 12][(h >> 5) % 4],
    km: 0.6 + (h % 45) / 10,
    offer: offerKey ? OFFERS[offerKey] : null
  };
}
function feeFor(r){
  const m = meta(r);
  if (S.mode === "Pickup" || S.profile.pro || m.offer?.type === "freedel") return 0;
  return m.fee;
}

/* ---------- 5. Pricing ---------- */
function lineKey(dishId, sel, note){
  const parts = Object.keys(sel).sort().map(k => k + "=" + [...sel[k]].sort().join("+"));
  return dishId + "|" + parts.join("&") + "|" + (note || "").trim().toLowerCase();
}
function unitPrice(d, sel){
  let p = d.price;
  groupsFor(d).forEach(g => {
    if (!groupVisible(g, sel)) return;
    (sel[g.id] || []).forEach(id => { p += g.options.find(o => o.id === id)?.price || 0; });
  });
  return Math.max(0, p);
}
function selLabel(d, sel, note){
  const out = [];
  groupsFor(d).forEach(g => {
    if (!groupVisible(g, sel)) return;
    const chosen = (sel[g.id] || []).map(id => g.options.find(o => o.id === id)).filter(Boolean);
    if (g.type === "one"){
      const first = g.options.find(o => o.def) || g.options[0];
      if (chosen[0] && (chosen[0].id !== first.id || d.builder)) out.push(chosen[0].label);
    } else chosen.forEach(o => out.push(o.label));
  });
  if (note) out.push(`“${note}”`);
  return out.join(" · ");
}

function bagRows(){
  return S.bag.lines.map(l => {
    const d = dish(l.dishId);
    if (!d) return null;
    const unit = unitPrice(d, l.sel);
    return {line: l, dish: d, unit, total: unit * l.qty};
  }).filter(Boolean);
}
const bagCount = () => S.bag.lines.reduce((s, l) => s + l.qty, 0);
const dishQty = id => S.bag.lines.filter(l => l.dishId === id).reduce((s, l) => s + l.qty, 0);

function totals(){
  const rows = bagRows();
  const sub = rows.reduce((s, x) => s + x.total, 0);
  const r = restaurant(S.bag.rid), m = r ? meta(r) : null;
  const pickup = S.mode === "Pickup";
  const baseFee = m && !pickup ? m.fee : 0;
  let fee = baseFee, feeNote = "";
  if (fee && S.profile.pro){ fee = 0; feeNote = "Akelny Pro"; }
  if (fee && m.offer?.type === "freedel"){ fee = 0; feeNote = "Restaurant offer"; }
  const offer = m?.offer?.type === "pct" ? sub * m.offer.value / 100 : 0;

  let promo = 0, promoNote = "";
  const code = S.promo && PROMO_CODES[S.promo];
  if (code){
    if (code.min && sub < code.min) promoNote = `Add ${money(code.min - sub)} more to use ${S.promo}`;
    else { promo = code.calc(sub - offer); if (code.freeDelivery && fee){ fee = 0; feeNote = S.promo; } }
  }
  let reward = 0, rewardNote = "";
  const rw = REWARDS.find(x => x.id === S.reward);
  if (rw){
    if (rw.min && sub < rw.min) rewardNote = `${rw.title} needs a ${money(rw.min)} order`;
    else if (rw.freeDelivery){ if (fee){ fee = 0; feeNote = "Reward"; } }
    else reward = rw.value;
  }
  const afterOffer = Math.max(0, sub - offer);
  promo = Math.min(promo, afterOffer);
  reward = Math.min(reward, afterOffer - promo);
  const taxable = Math.max(0, sub - offer - promo - reward);
  const service = sub ? clamp(sub * 0.03, 0.5, 3) : 0;
  const tip = pickup || !sub ? 0 : S.tip;
  const tax = taxable * TAX_RATE;
  const total = sub ? taxable + fee + service + tip + tax : 0;
  const min = m ? m.min : 0;
  return {
    rows, sub, r, m, offer, offerLabel: m?.offer?.label, promo, promoNote, reward, rewardNote, rewardObj: rw,
    baseFee, fee, feeNote, service, tip, tax, total, min, short: sub ? Math.max(0, min - sub) : 0,
    earn: Math.floor(taxable * POINTS_PER_DOLLAR)
  };
}

/* ---------- 6. Templates ---------- */
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

// A 3D-rendered food image. Falls back to the photo URL, then to a coloured tile.
function thumb(model, fallback = "", cls = ""){
  const src = F3D.thumbIfReady(model);
  return `<img class="thumb ${cls}" alt="" draggable="false" data-model="${esc(model)}" data-fallback="${esc(fallback || "")}" src="${src || BLANK}">`;
}

function offerBadge(m){ return m.offer ? `<span class="badge-offer">${icon("percent")}${esc(m.offer.label)}</span>` : ""; }
function feeText(r){
  if (S.mode === "Pickup") return `${icon("store")}Pickup`;
  const f = feeFor(r);
  return f ? `${icon("bike")}${money(f)}` : `<em class="free">${icon("bike")}Free</em>`;
}

function restaurantCard(r){
  const m = meta(r), fav = S.favs.includes(r.id);
  return `
  <a class="r-card rv" href="#/r/${esc(r.id)}" style="--tile:${restaurantColor(r)}">
    <div class="r-tile">
      <span class="tile-letter">${esc(initials(r.name))}</span>
      ${thumb(restaurantModel(r), r.image, "r-thumb")}
      ${offerBadge(m)}
      <button class="fav ${fav ? "on" : ""}" data-action="fav" data-id="${esc(r.id)}" aria-pressed="${fav}" aria-label="Save ${esc(r.name)}">${icon("heart")}</button>
    </div>
    <div class="r-body">
      <div class="r-title"><h3>${esc(r.name)}</h3><span class="rating">${icon("star")}${m.rating.toFixed(1)}</span></div>
      <p class="r-cuisine">${esc(r.cuisine)}</p>
      <p class="r-meta"><span>${icon("clock")}${S.mode === "Pickup" ? "Ready in " + m.eta + " min" : m.etaLabel}</span><span>${feeText(r)}</span><span>Min ${money(m.min)}</span></p>
    </div>
  </a>`;
}

function stepperHTML(d){
  const q = dishQty(d.id);
  if (!q) return `<button class="add-btn" data-action="quick-add" data-id="${esc(d.id)}" aria-label="Add ${esc(d.name)}">${icon("plus")}</button>`;
  return `<div class="stepper" role="group" aria-label="${esc(d.name)} quantity">
    <button data-action="dish-dec" data-id="${esc(d.id)}" aria-label="Remove one">${icon(q === 1 ? "trash" : "minus")}</button>
    <span>${q}</span>
    <button data-action="quick-add" data-id="${esc(d.id)}" aria-label="Add one">${icon("plus")}</button></div>`;
}

function dishCard(d, opts = {}){
  const info = dishInfo(d), r = restaurant(d.restaurantId);
  return `
  <article class="d-card rv" data-action="open-item" data-id="${esc(d.id)}" tabindex="0">
    <div class="d-text">
      <h4>${esc(d.name)}</h4>
      <div class="d-tags">
        ${opts.popular ? `<span class="tag hot">${icon("flame")}Popular</span>` : ""}
        ${d.builder ? `<span class="tag new">Customise</span>` : ""}
        ${info.veg ? `<span class="tag veg">${icon("leaf")}Veg</span>` : ""}
        ${info.spicy ? `<span class="tag spicy">${icon("flame")}Spicy</span>` : ""}
      </div>
      <p>${esc(d.description)}</p>
      <div class="d-price"><strong>${d.builder ? "from " : ""}${money(d.price)}</strong>${d.was ? `<s>${money(d.was)}</s>` : ""}<span class="kcal">${info.kcal} kcal</span></div>
    </div>
    <div class="d-media" style="--tile:${r ? restaurantColor(r) : "#F6C344"}">
      ${thumb(info.model, d.image)}
      <div class="stepper-slot" data-stepper="${esc(d.id)}">${stepperHTML(d)}</div>
    </div>
  </article>`;
}

function dealCard(d){
  const r = restaurant(d.restaurantId); if (!r) return "";
  const save = d.was ? Math.round((1 - d.price / d.was) * 100) : 0;
  return `
  <article class="deal-card rv" data-action="open-item" data-id="${esc(d.id)}" tabindex="0" style="--tile:${restaurantColor(r)}">
    <div class="deal-media">${thumb(dishInfo(d).model, d.image)}${save ? `<span class="save">Save ${save}%</span>` : ""}</div>
    <div class="deal-body">
      <p class="deal-from">${esc(r.name)}</p>
      <h3>${esc(d.name)}</h3>
      <p class="deal-desc">${esc(d.description)}</p>
      <div class="deal-foot">
        <div class="d-price"><strong>${money(d.price)}</strong>${d.was ? `<s>${money(d.was)}</s>` : ""}</div>
        <div class="stepper-slot" data-stepper="${esc(d.id)}">${stepperHTML(d)}</div>
      </div>
    </div>
  </article>`;
}

function rail(id, title, sub, items, link){
  if (!items.length) return "";
  return `
  <section class="rail-block">
    <div class="sec-head">
      <div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ""}</div>
      <div class="sec-actions">
        ${link ? `<a class="link" href="${link}">See all</a>` : ""}
        <button class="round" data-action="rail" data-target="${id}" data-dir="-1" aria-label="Scroll left">${icon("left")}</button>
        <button class="round" data-action="rail" data-target="${id}" data-dir="1" aria-label="Scroll right">${icon("right")}</button>
      </div>
    </div>
    <div class="rail" id="${id}">${items.join("")}</div>
  </section>`;
}

function emptyState(iconName, title, text, cta){
  return `<div class="empty rv"><div class="empty-ico">${icon(iconName)}</div><h3>${title}</h3>${text ? `<p>${text}</p>` : ""}${cta || ""}</div>`;
}

function segHTML(name, options, value, action){
  return `<div class="seg" role="radiogroup"><span class="seg-thumb"></span>${options.map(([v, label]) =>
    `<button type="button" role="radio" aria-checked="${v === value}" class="${v === value ? "on" : ""}" data-action="${action}" data-${name}="${esc(v)}">${label}</button>`).join("")}</div>`;
}

/* ---------- 7. Pages ---------- */
let HB = {sel: defaultSel(BUILDER_DISH), qty: 1};   // home burger builder state

function renderHome(){
  const el = $("#page-home");
  const a = selectedAddress();
  const live = liveRestaurants();
  const dealOfDay = S.dishes.find(d => d.id === "deal1" && d.available) || S.dishes.find(d => d.category === "Deals" && d.available);
  const first = (S.profile.name || "").split(" ")[0];

  const again = [];
  const seen = new Set();
  for (const o of S.orders){
    const r = restaurant(o.rid);
    if (r && r.active && !seen.has(r.id)){ seen.add(r.id); again.push(o); }
    if (again.length >= 6) break;
  }

  el.innerHTML = `
  <section class="hero">
    <div class="hero-copy">
      <h1>${first ? `Hungry, ${esc(first)}?` : "What are you craving?"}</h1>
      <p class="hero-sub">${S.mode === "Pickup" ? `${icon("store")} Pickup mode · skip the delivery fee` : a ? `${icon("pin")} Delivering to ${esc(a.street)}, ${esc(a.city)}` : `${icon("pin")} <button class="linkish" data-action="open-address">Add your address</button> to see delivery times`}</p>
      <div class="search big" data-search>
        ${icon("search")}
        <input type="search" placeholder="Burgers, pizza, iced latte…" autocomplete="off" aria-label="Search food">
        <div class="search-pop hidden"></div>
      </div>
      <div class="quick">
        <a href="#/browse?f=fast">${icon("bolt")}Under 30 min</a>
        <a href="#/browse?f=freeDel">${icon("bike")}Free delivery</a>
        <a href="#/browse?f=offers">${icon("percent")}Offers</a>
        <a href="#/browse?sort=rating">${icon("star")}Top rated</a>
      </div>
    </div>
    ${dealOfDay ? `
    <div class="hero-deal" data-action="open-item" data-id="${esc(dealOfDay.id)}" style="--tile:${restaurantColor(restaurant(dealOfDay.restaurantId))}">
      <div class="hero-deal-art">${thumb(dishInfo(dealOfDay).model, "", "big")}</div>
      <div class="hero-deal-info">
        <span class="pill-gold">Deal of the day</span>
        <h3>${esc(dealOfDay.name)}</h3>
        <p>${esc(restaurant(dealOfDay.restaurantId)?.name || "")}</p>
        <div class="d-price"><strong>${money(dealOfDay.price)}</strong>${dealOfDay.was ? `<s>${money(dealOfDay.was)}</s>` : ""}</div>
      </div>
    </div>` : ""}
  </section>

  <nav class="cats" aria-label="Cuisines">
    ${CUISINES.map((c, i) => `<a class="cat rv" style="--d:${i}" href="#/browse?cuisine=${encodeURIComponent(c.name)}"><span class="cat-tile">${thumb(c.model)}</span><span>${c.name}</span></a>`).join("")}
  </nav>

  <div class="offers">
    <article class="offer o-green rv">
      <div><h3>20% off your order</h3><p>Up to $8 on orders over $15.</p><button class="btn light" data-action="apply-code" data-code="AKELNY20">Use AKELNY20</button></div>
      ${thumb("combo:burger", "", "offer-art")}
    </article>
    <article class="offer o-gold rv">
      <div><h3>Delivery's on us</h3><p>Free delivery on any order.</p><button class="btn dark" data-action="apply-code" data-code="FREEDEL">Use FREEDEL</button></div>
      ${thumb("fries:plain", "", "offer-art")}
    </article>
    <article class="offer o-red rv">
      <div><h3>${S.points} points to spend</h3><p>Swap them for free fries, drinks or a burger.</p><a class="btn light" href="#/rewards">See rewards</a></div>
      ${thumb("donut:pink", "", "offer-art")}
    </article>
  </div>

  <section class="builder rv" id="builder">
    <div class="builder-stage" style="--tile:#F6C344">
      <div class="gl-slot" data-gl="builder"></div>
      ${thumb("burger:build", "", "stage-fallback")}
      <span class="stage-hint">${icon("spin")}Drag to spin · hover to see the layers</span>
    </div>
    <div class="builder-panel">
      <p class="muted-sm">${icon("store")}Akelny Burger Club</p>
      <h2>Build your own burger</h2>
      <div id="builder-groups"></div>
      <div class="builder-foot">
        <div class="builder-price"><strong id="build-price"></strong><small id="build-kcal"></small></div>
        <div class="stepper light" role="group" aria-label="Quantity">
          <button data-action="build-qty" data-d="-1" aria-label="Less">${icon("minus")}</button><span id="build-qty">1</span><button data-action="build-qty" data-d="1" aria-label="More">${icon("plus")}</button>
        </div>
        <button class="btn primary grow" data-action="build-add">${icon("bag")}Add to bag</button>
      </div>
    </div>
  </section>

  ${rail("rail-again", "Order again", "One tap to get your usual.", again.map(o => {
    const r = restaurant(o.rid);
    return `<article class="again-card rv" style="--tile:${restaurantColor(r)}">
      <div class="again-art">${thumb(restaurantModel(r), r.image)}</div>
      <div><h4>${esc(r.name)}</h4><p>${o.items.map(i => `${i.qty}× ${esc(i.name)}`).join(", ")}</p>
      <button class="btn small primary" data-action="reorder" data-id="${o.id}">${icon("redo")}Reorder · ${money(o.total)}</button></div>
    </article>`;
  }), "#/orders")}
  ${rail("rail-deals", "Deals near you", "Combos and bundles, already discounted.", S.dishes.filter(d => d.category === "Deals" && d.available && restaurant(d.restaurantId)?.active).map(dealCard), "#/deals")}
  ${rail("rail-fast", "Fastest near you", "", [...live].sort((x, y) => meta(x).eta - meta(y).eta).slice(0, 8).map(restaurantCard), "#/browse?sort=eta")}
  ${rail("rail-top", "Top rated", "", [...live].sort((x, y) => meta(y).rating - meta(x).rating).slice(0, 8).map(restaurantCard), "#/browse?sort=rating")}
  ${rail("rail-free", "Free delivery", "", live.filter(r => feeFor(r) === 0).map(restaurantCard), "#/browse?f=freeDel")}
  `;
  renderBuilderControls();
  F3D.mountBuilder();
}

function renderBuilderControls(){
  const box = $("#builder-groups"); if (!box) return;
  box.innerHTML = BUILDER_GROUPS.map(g => `
    <div class="b-group">
      <h4>${g.title}${g.type === "many" ? " <small>pick any</small>" : ""}</h4>
      <div class="chips">${g.options.map(o => {
        const on = (HB.sel[g.id] || []).includes(o.id);
        return `<button class="chip ${on ? "on" : ""}" aria-pressed="${on}" data-action="build-opt" data-g="${g.id}" data-o="${o.id}">${g.type === "many" ? (on ? icon("check") : icon("plus")) : ""}${esc(o.label)}${o.price ? ` <small>+${money(o.price)}</small>` : ""}</button>`;
      }).join("")}</div>
    </div>`).join("");
  $("#build-price").textContent = money(unitPrice(BUILDER_DISH, HB.sel) * HB.qty);
  const p = Number(HB.sel.patties[0]), c = Number(HB.sel.cheese[0]);
  $("#build-kcal").textContent = `about ${520 + (p - 1) * 240 + c * 110 + HB.sel.toppings.length * 15 + (HB.sel.toppings.includes("bacon") ? 90 : 0)} kcal`;
  $("#build-qty").textContent = HB.qty;
}

/* --- Browse --- */
let BROWSE = {q: "", cuisine: "All", sort: "recommended", offers: false, freeDel: false, fast: false, top: false, favs: false};
function renderBrowse(rt){
  const p = rt.params;
  BROWSE = {q: p.get("q") || "", cuisine: p.get("cuisine") || "All", sort: p.get("sort") || "recommended", offers: false, freeDel: false, fast: false, top: false, favs: false};
  (p.get("f") || "").split(",").filter(Boolean).forEach(k => { if (k in BROWSE) BROWSE[k] = true; });

  $("#page-browse").innerHTML = `
    <div class="page-head">
      <h1>Restaurants</h1>
      <p id="browse-count"></p>
    </div>
    <nav class="cats small" aria-label="Cuisines">
      <button class="cat ${BROWSE.cuisine === "All" ? "on" : ""}" data-action="browse-cuisine" data-c="All"><span class="cat-tile all">${icon("grid")}</span><span>All</span></button>
      ${CUISINES.map(c => `<button class="cat ${BROWSE.cuisine === c.name ? "on" : ""}" data-action="browse-cuisine" data-c="${c.name}"><span class="cat-tile">${thumb(c.model)}</span><span>${c.name}</span></button>`).join("")}
    </nav>
    <div class="toolbar">
      <div class="search field">${icon("search")}<input id="browse-q" type="search" placeholder="Search restaurants or dishes" value="${esc(BROWSE.q)}" aria-label="Search restaurants"></div>
      <label class="select">${icon("sliders")}<select id="browse-sort" aria-label="Sort">
        ${[["recommended", "Recommended"], ["rating", "Top rated"], ["eta", "Fastest"], ["fee", "Lowest delivery fee"], ["min", "Lowest minimum"], ["km", "Nearest"]].map(([v, l]) => `<option value="${v}" ${BROWSE.sort === v ? "selected" : ""}>${l}</option>`).join("")}
      </select></label>
    </div>
    <div class="filter-chips">
      ${[["offers", "percent", "Offers"], ["freeDel", "bike", "Free delivery"], ["fast", "bolt", "Under 30 min"], ["top", "star", "Rated 4.5+"], ["favs", "heart", "Saved"]].map(([k, ic, l]) =>
        `<button class="fchip ${BROWSE[k] ? "on" : ""}" aria-pressed="${BROWSE[k]}" data-action="browse-filter" data-k="${k}">${icon(ic)}${l}</button>`).join("")}
    </div>
    <div class="r-grid" id="browse-grid"></div>`;
  renderBrowseGrid();
}
function renderBrowseGrid(){
  const q = BROWSE.q.trim().toLowerCase();
  const list = liveRestaurants().filter(r => {
    const m = meta(r);
    if (BROWSE.cuisine !== "All"){
      const c = CUISINES.find(x => x.name === BROWSE.cuisine);
      if (c && !c.match.test((r.cuisine + " " + r.name + " " + r.description).toLowerCase())) return false;
    }
    if (q){
      const text = (r.name + " " + r.cuisine + " " + r.description + " " + menuOf(r.id).map(d => d.name).join(" ")).toLowerCase();
      if (!text.includes(q)) return false;
    }
    if (BROWSE.offers && !m.offer) return false;
    if (BROWSE.freeDel && feeFor(r) !== 0) return false;
    if (BROWSE.fast && m.eta + 10 > 30) return false;
    if (BROWSE.top && m.rating < 4.5) return false;
    if (BROWSE.favs && !S.favs.includes(r.id)) return false;
    return true;
  });
  const by = {
    recommended: (a, b) => (!!meta(b).offer - !!meta(a).offer) || meta(b).rating - meta(a).rating,
    rating: (a, b) => meta(b).rating - meta(a).rating,
    eta: (a, b) => meta(a).eta - meta(b).eta,
    fee: (a, b) => feeFor(a) - feeFor(b),
    min: (a, b) => meta(a).min - meta(b).min,
    km: (a, b) => meta(a).km - meta(b).km
  }[BROWSE.sort] || (() => 0);
  list.sort(by);
  $("#browse-count").textContent = `${list.length} ${list.length === 1 ? "place" : "places"}${BROWSE.cuisine !== "All" ? " · " + BROWSE.cuisine : ""}${q ? ` · “${BROWSE.q}”` : ""}`;
  $("#browse-grid").innerHTML = list.map(restaurantCard).join("") ||
    emptyState("search", "Nothing matches those filters", "Try removing a filter or searching for something else.", `<button class="btn ghost" data-action="browse-reset">Clear filters</button>`);
  afterRender();
}
function browseToHash(){
  const p = new URLSearchParams();
  if (BROWSE.q) p.set("q", BROWSE.q);
  if (BROWSE.cuisine !== "All") p.set("cuisine", BROWSE.cuisine);
  if (BROWSE.sort !== "recommended") p.set("sort", BROWSE.sort);
  const f = ["offers", "freeDel", "fast", "top", "favs"].filter(k => BROWSE[k]);
  if (f.length) p.set("f", f.join(","));
  const qs = p.toString();
  history.replaceState(null, "", "#/browse" + (qs ? "?" + qs : ""));
}

/* --- Restaurant menu --- */
let menuVegOnly = false;
function renderRestaurant(rt){
  const r = restaurant(rt.id);
  const el = $("#page-restaurant");
  if (!r){ el.innerHTML = emptyState("store", "Restaurant not found", "", `<a class="btn primary" href="#/browse">Browse restaurants</a>`); return; }
  const m = meta(r), fav = S.favs.includes(r.id);
  el.innerHTML = `
    <div class="r-hero" style="--tile:${restaurantColor(r)}">
      <a class="back" href="#/browse">${icon("left")}All restaurants</a>
      <div class="r-hero-grid">
        <div class="r-hero-text">
          <h1>${esc(r.name)}</h1>
          <p>${esc(r.cuisine)} · ${esc(r.description)}</p>
          <div class="facts">
            <span>${icon("star")}<b>${m.rating.toFixed(1)}</b> (${m.count})</span>
            <span>${icon("clock")}${S.mode === "Pickup" ? "Ready in " + m.eta + " min" : m.etaLabel}</span>
            <span>${feeText(r)}</span>
            <span>${icon("bag")}Min ${money(m.min)}</span>
            <span>${icon("pin")}${m.km.toFixed(1)} km</span>
          </div>
          ${m.offer ? `<p class="offer-line">${icon("percent")}${esc(m.offer.label)}${m.offer.type === "pct" ? " your order, applied at checkout" : " on every order"}</p>` : ""}
        </div>
        <div class="r-hero-art">${thumb(restaurantModel(r), r.image, "big")}</div>
        <button class="fav big ${fav ? "on" : ""}" data-action="fav" data-id="${esc(r.id)}" aria-pressed="${fav}" aria-label="Save restaurant">${icon("heart")}</button>
      </div>
    </div>
    <div class="menu-bar" id="menu-bar">
      <div class="menu-tabs" id="menu-tabs"></div>
      <div class="menu-tools">
        <div class="search field small">${icon("search")}<input id="menu-q" type="search" placeholder="Search menu" aria-label="Search menu"></div>
        <label class="switch"><input type="checkbox" id="veg-only" ${menuVegOnly ? "checked" : ""}><span class="track"><i></i></span>Veg only</label>
      </div>
    </div>
    <div class="menu-layout">
      <div id="menu-sections"></div>
      <aside class="mini-bag" id="mini-bag"></aside>
    </div>`;
  renderMenuSections(r);
  renderMiniBag();
  const item = rt.params.get("item");
  if (item && dish(item)) setTimeout(() => openItem(item), 250);
}

let spy = null;
function renderMenuSections(r){
  r = r || restaurant(current.id);
  if (!r) return;
  const q = ($("#menu-q")?.value || "").trim().toLowerCase();
  let items = menuOf(r.id).filter(d => (!q || (d.name + " " + d.description).toLowerCase().includes(q)) && (!menuVegOnly || dishInfo(d).veg));
  const counts = {};
  S.orders.forEach(o => o.items.forEach(i => { counts[i.id] = (counts[i.id] || 0) + i.qty; }));
  const sections = [];
  const deals = items.filter(d => d.category === "Deals");
  if (deals.length) sections.push({id: "sec-deals", title: "Deals", items: deals});
  const mains = items.filter(d => d.category !== "Deals");
  if (!q && mains.length >= 5){
    const pop = [...mains].filter(d => !d.builder).sort((a, b) => (counts[b.id] || 0) - (counts[a.id] || 0) || hash(a.id) % 7 - hash(b.id) % 7).slice(0, 3);
    sections.push({id: "sec-popular", title: "Popular", items: pop, popular: true});
  }
  ["Main Dishes", "Appetizers", "Desserts", "Drinks"].forEach(c => {
    const list = mains.filter(d => d.category === c);
    if (list.length) sections.push({id: "sec-" + c.split(" ")[0].toLowerCase(), title: c === "Main Dishes" ? "Mains" : c === "Appetizers" ? "Sides" : c, items: list});
  });
  $("#menu-tabs").innerHTML = sections.map((s, i) => `<button class="${i ? "" : "on"}" data-action="scroll-sec" data-sec="${s.id}">${s.title}</button>`).join("") + `<span class="tab-ink"></span>`;
  $("#menu-sections").innerHTML = sections.map(s => `
    <section class="menu-sec" id="${s.id}">
      <h2>${s.title}</h2>
      <div class="d-grid">${s.items.map(d => d.category === "Deals" ? dealCard(d) : dishCard(d, {popular: s.popular})).join("")}</div>
    </section>`).join("") || emptyState("search", "No dishes match", menuVegOnly ? "Turn off “Veg only” to see everything." : "Try a different search.");
  moveInk();
  spy?.disconnect();
  if ("IntersectionObserver" in window){
    spy = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting){ $$("#menu-tabs button").forEach(b => b.classList.toggle("on", b.dataset.sec === e.target.id)); moveInk(); }
    }), {rootMargin: "-140px 0px -65% 0px"});
    $$(".menu-sec").forEach(s => spy.observe(s));
  }
  afterRender();
}
function moveInk(){
  const tabs = $("#menu-tabs"); if (!tabs) return;
  const on = $("button.on", tabs) || $("button", tabs), ink = $(".tab-ink", tabs);
  if (!on || !ink) return;
  ink.style.width = on.offsetWidth + "px";
  ink.style.transform = `translateX(${on.offsetLeft}px)`;
  if (on.offsetLeft < tabs.scrollLeft || on.offsetLeft + on.offsetWidth > tabs.scrollLeft + tabs.clientWidth) tabs.scrollTo({left: on.offsetLeft - 20, behavior: "smooth"});
}

function bagLinesHTML(t, compact){
  return t.rows.map(({line, dish: d, total}) => `
    <div class="bag-line">
      ${compact ? "" : `<div class="bag-thumb" style="--tile:${restaurantColor(t.r)}">${thumb(dishInfo(d).model, d.image)}</div>`}
      <div class="bag-text"><strong>${esc(d.name)}</strong>${selLabel(d, line.sel, line.note) ? `<small>${esc(selLabel(d, line.sel, line.note))}</small>` : ""}
        <div class="stepper sm"><button data-action="line-dec" data-key="${esc(line.key)}" aria-label="Less">${icon(line.qty === 1 ? "trash" : "minus")}</button><span>${line.qty}</span><button data-action="line-inc" data-key="${esc(line.key)}" aria-label="More">${icon("plus")}</button></div>
      </div>
      <strong class="bag-price">${money(total)}</strong>
    </div>`).join("");
}
function minBar(t){
  if (!t.short) return "";
  return `<div class="min-bar"><p>Add <b>${money(t.short)}</b> to reach the ${money(t.min)} minimum</p><div class="bar"><i style="width:${clamp(t.sub / t.min * 100, 0, 100)}%"></i></div></div>`;
}
function renderMiniBag(){
  const el = $("#mini-bag"); if (!el) return;
  const t = totals();
  if (!t.rows.length){ el.innerHTML = `<h3>Your bag</h3><div class="mini-empty">${icon("bag")}<p>Your bag is empty.</p></div>`; return; }
  const other = current.name === "r" && t.r && t.r.id !== current.id;
  el.innerHTML = `<h3>Your bag</h3>${other ? `<p class="note">${icon("alert")}Items from <a href="#/r/${t.r.id}">${esc(t.r.name)}</a></p>` : ""}
    ${bagLinesHTML(t, true)}${minBar(t)}
    <div class="sum-row"><span>Subtotal</span><b>${money(t.sub)}</b></div>
    <a class="btn primary full ${t.short ? "disabled" : ""}" href="#/checkout" ${t.short ? 'aria-disabled="true" data-action="need-min"' : ""}>Checkout ${icon("arrow")}</a>`;
}

/* --- Deals --- */
function renderDeals(){
  const deals = S.dishes.filter(d => d.category === "Deals" && d.available && restaurant(d.restaurantId)?.active);
  $("#page-deals").innerHTML = `
    <div class="page-head"><h1>Deals</h1><p>Bundles and combos, already discounted. Codes stack with restaurant offers.</p></div>
    <div class="codes">
      ${Object.entries(PROMO_CODES).map(([code, c]) => `<div class="code-card rv"><div><b>${code}</b><span>${esc(c.label)}${c.min && !c.freeDelivery ? ` · min ${money(c.min)}` : ""}</span></div><button class="btn small ${S.promo === code ? "ghost" : "primary"}" data-action="apply-code" data-code="${code}">${S.promo === code ? icon("check") + "Applied" : "Apply"}</button></div>`).join("")}
    </div>
    <div class="deal-grid">${deals.map(dealCard).join("") || emptyState("tag", "No deals right now", "Check back soon.")}</div>`;
}

/* --- Rewards --- */
function tierInfo(){
  let i = 0; TIERS.forEach((t, k) => { if (S.lifetime >= t.at) i = k; });
  const cur = TIERS[i], next = TIERS[i + 1];
  return {cur, next, pct: next ? (S.lifetime - cur.at) / (next.at - cur.at) * 100 : 100};
}
function renderRewards(){
  const t = tierInfo();
  $("#page-rewards").innerHTML = `
    <div class="rewards-top">
      <div class="points-card">
        <p>Your points</p>
        <strong class="points-num" data-count="${S.points}">0</strong>
        <div class="tier"><span>${t.cur.name}</span>${t.next ? `<span>${t.next.at - S.lifetime} to ${t.next.name}</span>` : "<span>Top tier</span>"}</div>
        <div class="bar gold"><i style="width:${clamp(t.pct, 2, 100)}%"></i></div>
      </div>
      <div class="how">
        <h3>How it works</h3>
        <ol>
          <li><b>Earn ${POINTS_PER_DOLLAR} points per $1</b> on every order, added as soon as you order.</li>
          <li><b>Pick a reward</b> below. It's applied to your next checkout.</li>
          <li><b>Points are spent</b> only when that order is placed.</li>
        </ol>
      </div>
    </div>
    <h2 class="h2">Rewards</h2>
    <div class="reward-grid">
      ${REWARDS.map(rw => {
        const chosen = S.reward === rw.id, can = S.points >= rw.pts;
        return `<article class="reward rv ${chosen ? "chosen" : ""}">
          <div class="reward-art">${thumb(rw.model)}</div>
          <h3>${rw.title}</h3><p>${rw.note}</p>
          <div class="reward-foot"><span class="pts">${rw.pts} pts</span>
          ${chosen ? `<button class="btn small ghost" data-action="unredeem">${icon("check")}Selected</button>`
            : can ? `<button class="btn small primary" data-action="redeem" data-id="${rw.id}">Use</button>`
            : `<span class="need">${rw.pts - S.points} more</span>`}</div>
        </article>`;
      }).join("")}
    </div>
    <h2 class="h2">History</h2>
    <ul class="history">${S.pointsLog.slice(0, 12).map(h => `<li><span>${esc(h.text)}<small>${esc(h.date)}</small></span><b class="${h.pts < 0 ? "neg" : ""}">${h.pts > 0 ? "+" : ""}${h.pts}</b></li>`).join("")}</ul>`;
  countUp($(".points-num"));
}

/* --- Checkout --- */
function renderCheckout(){
  const el = $("#page-checkout");
  const t = totals();
  if (!t.rows.length){
    el.innerHTML = emptyState("bag", "Your bag is empty", "Add something from a restaurant to check out.", `<a class="btn primary" href="#/browse">Browse restaurants</a>`);
    return;
  }
  const pickup = S.mode === "Pickup", a = selectedAddress();
  const slots = [];
  const start = new Date(Date.now() + 60 * 60000); start.setMinutes(Math.ceil(start.getMinutes() / 15) * 15, 0, 0);
  for (let i = 0; i < 12; i++){
    const d = new Date(start.getTime() + i * 30 * 60000);
    slots.push(`${d.toDateString() === new Date().toDateString() ? "Today" : "Tomorrow"} ${d.toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"})}`);
  }
  el.innerHTML = `
    <div class="page-head"><h1>Checkout</h1><p>${esc(t.r?.name || "")}</p></div>
    <div class="co-layout">
      <form id="co-form" class="co-form" novalidate>
        <section class="co-sec">
          <h3>Order type</h3>
          ${segHTML("mode", [["Delivery", `${icon("bike")}Delivery`], ["Pickup", `${icon("store")}Pickup`]], S.mode, "mode")}
        </section>

        ${pickup ? `
        <section class="co-sec">
          <h3>Pickup from</h3>
          <div class="store-card" style="--tile:${restaurantColor(t.r)}"><div class="store-art">${thumb(restaurantModel(t.r), t.r.image)}</div>
          <div><b>${esc(t.r.name)}</b><p>${t.m.km.toFixed(1)} km away · ready in about ${t.m.eta} min</p><p class="muted-sm">Show your order number at the counter.</p></div></div>
        </section>` : `
        <section class="co-sec">
          <h3>Delivery address</h3>
          ${S.addresses.length ? `<div class="addr-chips">${S.addresses.map(x => `<button type="button" class="chip ${x.id === S.addrId ? "on" : ""}" data-action="use-address" data-id="${x.id}">${icon(x.label === "Work" ? "store" : "home")}${esc(x.label)} · ${esc(x.street)}</button>`).join("")}</div>` : ""}
          <div class="grid-2">
            <label class="fld"><span>Building *</span><input id="co-building" value="${esc(a?.building || "")}" autocomplete="address-line2"></label>
            <label class="fld"><span>Floor / apartment *</span><input id="co-apt" value="${esc(a?.apt || "")}"></label>
          </div>
          <label class="fld"><span>Street & area *</span><input id="co-street" value="${esc(a?.street || "")}" autocomplete="address-line1"></label>
          <label class="fld"><span>City *</span><input id="co-city" value="${esc(a?.city || "")}" autocomplete="address-level2"></label>
          <label class="check"><input type="checkbox" id="co-save" ${S.addresses.length ? "" : "checked"}><span></span>Save this address</label>
        </section>`}

        <section class="co-sec">
          <h3>When</h3>
          <div class="radio-cards two">
            <label class="rc"><input type="radio" name="when" value="asap" checked><span>${icon("bolt")}<b>As soon as possible</b><small>${pickup ? "Ready in " + t.m.eta + " min" : t.m.etaLabel}</small></span></label>
            <label class="rc"><input type="radio" name="when" value="later"><span>${icon("calendar")}<b>Schedule</b><small>Pick a time</small></span></label>
          </div>
          <label class="fld hidden" id="co-slot-wrap"><span>Time</span><select id="co-slot">${slots.map(s => `<option>${s}</option>`).join("")}</select></label>
        </section>

        <section class="co-sec">
          <h3>Contact</h3>
          <div class="grid-2">
            <label class="fld"><span>Full name *</span><input id="co-name" value="${esc(S.profile.name)}" autocomplete="name"></label>
            <label class="fld"><span>Phone *</span><input id="co-phone" type="tel" inputmode="tel" value="${esc(S.profile.phone)}" placeholder="01012345678" autocomplete="tel"></label>
          </div>
        </section>

        <section class="co-sec">
          <h3>Payment</h3>
          <div class="radio-cards three">
            <label class="rc"><input type="radio" name="pay" value="Cash" checked><span>${icon("cash")}<b>Cash</b><small>Pay on ${pickup ? "pickup" : "delivery"}</small></span></label>
            <label class="rc"><input type="radio" name="pay" value="Card on delivery"><span>${icon("card")}<b>Card</b><small>Card machine at the ${pickup ? "counter" : "door"}</small></span></label>
            <label class="rc"><input type="radio" name="pay" value="Wallet"><span>${icon("wallet")}<b>Wallet</b><small>Demo balance</small></span></label>
          </div>
        </section>

        ${pickup ? "" : `
        <section class="co-sec">
          <h3>Tip your rider</h3>
          <p class="muted-sm">Your rider keeps all of it.</p>
          <div class="tips">${[0, 1, 2, 3, 5].map(v => `<button type="button" class="chip ${S.tip === v ? "on" : ""}" data-action="tip" data-v="${v}">${v ? "$" + v : "Not now"}</button>`).join("")}</div>
        </section>
        <section class="co-sec">
          <h3>Drop-off</h3>
          <label class="switch row"><input type="checkbox" id="co-contactless"><span class="track"><i></i></span>${icon("door")}Leave it at my door</label>
          <label class="switch row"><input type="checkbox" id="co-cutlery"><span class="track"><i></i></span>${icon("fork")}Include cutlery</label>
          <label class="fld"><span>Note for the rider</span><textarea id="co-notes" rows="2" placeholder="Gate code, landmark…"></textarea></label>
        </section>`}
        <p class="form-error" id="co-error" role="alert"></p>
      </form>
      <aside class="co-side" id="co-side"></aside>
    </div>`;
  renderCoSide();
}
function renderCoSide(){
  const el = $("#co-side"); if (!el) return;
  const t = totals();
  const fee = S.mode === "Pickup" ? "Free" : (!t.fee && t.baseFee) ? `<s>${money(t.baseFee)}</s> Free` : money(t.fee);
  const usable = REWARDS.filter(rw => S.points >= rw.pts || S.reward === rw.id);
  el.innerHTML = `
    <div class="co-card">
      <h3>Your order</h3>
      <div class="bag-lines">${bagLinesHTML(t, false)}</div>
      <a class="link" href="#/r/${t.r?.id}">${icon("plus")}Add more items</a>
    </div>
    <div class="co-card">
      ${S.promo ? `<div class="applied">${icon("percent")}<span><b>${S.promo}</b> ${esc(PROMO_CODES[S.promo].label)}${t.promoNote ? `<small>${esc(t.promoNote)}</small>` : ""}</span><button class="x" data-action="remove-code" aria-label="Remove code">${icon("close")}</button></div>`
        : `<div class="promo-row"><input id="promo-input" placeholder="Promo code" aria-label="Promo code" autocomplete="off"><button class="btn small dark" data-action="apply-code-input">Apply</button></div>`}
      ${usable.length ? `<label class="fld"><span>Reward</span><select id="co-reward"><option value="">No reward</option>${usable.map(rw => `<option value="${rw.id}" ${S.reward === rw.id ? "selected" : ""}>${rw.title} · ${rw.pts} pts</option>`).join("")}</select></label>` : ""}
      ${t.rewardNote ? `<p class="note">${icon("alert")}${esc(t.rewardNote)}</p>` : ""}
      <div class="sum">
        <div class="sum-row"><span>Subtotal</span><b>${money(t.sub)}</b></div>
        ${t.offer ? `<div class="sum-row good"><span>${esc(t.r.name)} · ${esc(t.offerLabel)}</span><b>−${money(t.offer)}</b></div>` : ""}
        ${t.promo ? `<div class="sum-row good"><span>Code ${S.promo}</span><b>−${money(t.promo)}</b></div>` : ""}
        ${t.reward ? `<div class="sum-row good"><span>Reward · ${esc(t.rewardObj.title)}</span><b>−${money(t.reward)}</b></div>` : ""}
        <div class="sum-row"><span>Delivery${t.feeNote ? ` <small>(${esc(t.feeNote)})</small>` : ""}</span><b>${fee}</b></div>
        <div class="sum-row"><span>Service fee</span><b>${money(t.service)}</b></div>
        ${t.tip ? `<div class="sum-row"><span>Rider tip</span><b>${money(t.tip)}</b></div>` : ""}
        <div class="sum-row"><span>Tax (8%)</span><b>${money(t.tax)}</b></div>
        <div class="sum-row total"><span>Total</span><b>${money(t.total)}</b></div>
      </div>
      ${minBar(t)}
      <p class="earn">${icon("gift")}You'll earn <b>${t.earn} points</b></p>
      <button class="btn primary full big" type="submit" form="co-form" ${t.short ? "disabled" : ""}>Place order · ${money(t.total)}</button>
      <p class="muted-sm center">Demo checkout. No real payment is taken.</p>
    </div>`;
}

/* --- Tracking --- */
function autoStatus(o){
  if (o.manual || o.status === "Cancelled") return o.status;
  const e = (Date.now() - o.createdAt) / 1000;
  let s = FLOW[0];
  STAGE_SECONDS.forEach((sec, i) => { if (e >= sec) s = FLOW[i]; });
  return s;
}
function syncStatuses(){
  let changed = false;
  S.orders.forEach(o => { const s = autoStatus(o); if (s !== o.status){ o.status = s; changed = true; } });
  if (changed) save();
}
function routeProgress(o){
  if (o.status === "Completed") return 1;
  if (o.status !== "On the way") return 0;
  if (o.manual) return 0.5;
  const e = (Date.now() - o.createdAt) / 1000;
  return clamp((e - STAGE_SECONDS[2]) / (STAGE_SECONDS[3] - STAGE_SECONDS[2]), 0, 1);
}
let trackTimer = null;
function renderTrack(rt){
  syncStatuses();
  const o = S.orders.find(x => String(x.id) === String(rt.id)) || S.orders[0];
  const el = $("#page-track");
  if (!o){ el.innerHTML = emptyState("receipt", "No orders yet", "", `<a class="btn primary" href="#/browse">Order something</a>`); return; }
  const r = restaurant(o.rid);
  const pickup = o.method === "Pickup";
  const steps = pickup ? ["Order placed", "Preparing", "Ready for pickup", "Picked up"] : ["Order placed", "Preparing", "On the way", "Delivered"];
  const rider = RIDERS[hash(o.id) % RIDERS.length];
  el.innerHTML = `
    <div class="track-layout">
      <div class="track-map ${pickup ? "is-pickup" : ""}" style="--tile:${r ? restaurantColor(r) : "#F6C344"}">
        <div class="gl-slot" data-gl="map"></div>
        <div class="map-fallback"><div class="mf-road"><i id="mf-dot"></i></div></div>
        <div class="eta-card"><small id="tr-label"></small><strong id="tr-eta"></strong></div>
      </div>
      <div class="track-side">
        <p class="muted-sm">Order #${String(o.id).slice(-6)} · ${esc(o.date)}</p>
        <h1>${esc(r?.name || o.rname)}</h1>
        <ol class="t-steps" id="tr-steps">${steps.map((s, i) => `<li data-i="${i}"><span class="dot">${icon("check")}</span>${s}</li>`).join("")}</ol>
        ${pickup ? "" : `<div class="rider">
          <span class="avatar">${rider[0]}</span>
          <div><b>${rider}</b><small>Your rider · scooter ${1000 + hash(o.id) % 8999}</small></div>
          <button class="round" data-action="demo" data-msg="Calling isn't connected in this demo." aria-label="Call rider">${icon("phone")}</button>
          <button class="round" data-action="demo" data-msg="Chat isn't connected in this demo." aria-label="Message rider">${icon("chat")}</button>
        </div>`}
        <details class="receipt" ${rt.params.get("receipt") ? "open" : ""}>
          <summary>Order details ${icon("down")}</summary>
          <ul>${o.items.map(i => `<li><span>${i.qty}× ${esc(i.name)}${i.options ? `<small>${esc(i.options)}</small>` : ""}</span><b>${money(i.price * i.qty)}</b></li>`).join("")}</ul>
          <div class="sum">
            <div class="sum-row"><span>Subtotal</span><b>${money(o.subtotal)}</b></div>
            ${o.discount ? `<div class="sum-row good"><span>Discounts</span><b>−${money(o.discount)}</b></div>` : ""}
            <div class="sum-row"><span>Delivery</span><b>${money(o.deliveryFee)}</b></div>
            <div class="sum-row"><span>Service fee</span><b>${money(o.serviceFee)}</b></div>
            ${o.tip ? `<div class="sum-row"><span>Tip</span><b>${money(o.tip)}</b></div>` : ""}
            <div class="sum-row"><span>Tax</span><b>${money(o.tax)}</b></div>
            <div class="sum-row total"><span>Total</span><b>${money(o.total)}</b></div>
          </div>
          <p class="muted-sm">${esc(o.payment)} · ${pickup ? "Pickup" : esc(`${o.buildingNumber}, ${o.aptNumber}, ${o.address}, ${o.city}`)}${o.schedule !== "ASAP" ? " · " + esc(o.schedule) : ""}</p>
        </details>
        <div class="track-actions" id="tr-actions"></div>
      </div>
    </div>`;
  updateTrack(o.id);
  F3D.mountMap(pickup);
  clearInterval(trackTimer);
  trackTimer = setInterval(() => { if (current.name !== "track") return clearInterval(trackTimer); updateTrack(o.id); }, 1000);
}
function updateTrack(id){
  syncStatuses();
  const o = S.orders.find(x => x.id === id); if (!o) return;
  const idx = FLOW.indexOf(o.status), p = routeProgress(o), pickup = o.method === "Pickup";
  const done = o.status === "Completed", cancelled = o.status === "Cancelled";
  let label, eta;
  if (cancelled){ label = "Status"; eta = "Cancelled"; }
  else if (done){ label = pickup ? "Picked up" : "Delivered"; eta = "Enjoy!"; }
  else {
    const frac = idx < 2 ? idx * 0.2 : 0.4 + 0.6 * p;
    label = pickup ? "Ready in" : "Arriving in";
    eta = `${Math.max(1, Math.round(o.eta * (1 - frac)))} min`;
  }
  $("#tr-label").textContent = label; $("#tr-eta").textContent = eta;
  $$("#tr-steps li").forEach(li => {
    const i = Number(li.dataset.i);
    li.classList.toggle("done", !cancelled && (i < idx || done));
    li.classList.toggle("now", !cancelled && i === idx && !done);
  });
  const dot = $("#mf-dot"); if (dot) dot.style.left = (pickup ? (done ? 100 : idx / 3 * 100) : p * 100) + "%";
  F3D.setMapProgress(pickup ? 0 : p, o.status);
  const acts = $("#tr-actions");
  const key = o.status + (o.rating || 0) + (o.issue ? 1 : 0);
  if (acts && acts.dataset.key !== key){
    acts.dataset.key = key;
    acts.innerHTML = (done ? `<div class="rate"><span>Rate this order</span><div class="stars">${[1, 2, 3, 4, 5].map(n => `<button class="${n <= (o.rating || 0) ? "on" : ""}" data-action="rate" data-id="${o.id}" data-n="${n}" aria-label="${n} stars">${icon("star")}</button>`).join("")}</div></div>` : "")
      + (o.issue ? `<p class="note">${icon("check")}Reported: ${esc(o.issue)}. The restaurant has been notified (demo).</p>`
        : `<details class="report"><summary>${icon("alert")}Something wrong?</summary><div class="chips">${["Missing item", "Wrong item", "Order is late", "Food was cold"].map(x => `<button class="chip" data-action="report" data-id="${o.id}" data-issue="${x}">${x}</button>`).join("")}</div></details>`)
      + `<div class="row"><button class="btn ghost" data-action="reorder" data-id="${o.id}">${icon("redo")}Reorder</button><a class="btn ghost" href="#/orders">All orders</a></div>`;
  }
  if (done || cancelled) clearInterval(trackTimer);
}

/* --- Orders --- */
let ordersTab = "active";
function renderOrders(){
  syncStatuses();
  const isActive = o => !["Completed", "Cancelled"].includes(o.status);
  const list = S.orders.filter(o => ordersTab === "active" ? isActive(o) : !isActive(o));
  $("#page-orders").innerHTML = `
    <div class="page-head"><h1>Orders</h1></div>
    ${segHTML("tab", [["active", `Active <b>${S.orders.filter(isActive).length}</b>`], ["past", "Past"]], ordersTab, "orders-tab")}
    <div class="order-list">
      ${list.map(o => {
        const r = restaurant(o.rid);
        const cls = o.status === "Completed" ? "ok" : o.status === "Cancelled" ? "bad" : "live";
        return `<article class="order rv">
          <div class="order-art" style="--tile:${r ? restaurantColor(r) : "#F6C344"}">${r ? thumb(restaurantModel(r), r.image) : ""}</div>
          <div class="order-main">
            <div class="order-top"><h3>${esc(r?.name || o.rname)}</h3><span class="status ${cls}">${esc(o.status)}</span></div>
            <p>${o.items.map(i => `${i.qty}× ${esc(i.name)}`).join(", ")}</p>
            <p class="muted-sm">${esc(o.date)} · ${esc(o.method)} · <b>${money(o.total)}</b></p>
          </div>
          <div class="order-actions">
            ${isActive(o) ? `<a class="btn small primary" href="#/track/${o.id}">Track ${icon("arrow")}</a>`
              : `<a class="btn small ghost" href="#/track/${o.id}?receipt=1">Receipt</a><button class="btn small primary" data-action="reorder" data-id="${o.id}">${icon("redo")}Reorder</button>`}
            ${o.status === "Completed" ? `<div class="stars sm">${[1, 2, 3, 4, 5].map(n => `<button class="${n <= (o.rating || 0) ? "on" : ""}" data-action="rate" data-id="${o.id}" data-n="${n}" aria-label="${n} stars">${icon("star")}</button>`).join("")}</div>` : ""}
          </div>
        </article>`;
      }).join("") || emptyState(ordersTab === "active" ? "bike" : "receipt", ordersTab === "active" ? "No active orders" : "No past orders yet", "", `<a class="btn primary" href="#/browse">Find something to eat</a>`)}
    </div>`;
}

/* --- Account --- */
function renderAccount(){
  const favs = S.restaurants.filter(r => S.favs.includes(r.id));
  const t = tierInfo();
  $("#page-account").innerHTML = `
    <div class="page-head"><h1>Account</h1></div>
    <div class="acct-grid">
      <form class="card" id="profile-form">
        <h3>Profile</h3>
        <label class="fld"><span>Full name</span><input id="pf-name" value="${esc(S.profile.name)}" autocomplete="name"></label>
        <label class="fld"><span>Phone</span><input id="pf-phone" type="tel" value="${esc(S.profile.phone)}" autocomplete="tel"></label>
        <button class="btn primary" type="submit">Save</button>
      </form>
      <div class="card pro ${S.profile.pro ? "on" : ""}">
        <h3>${icon("crown")}Akelny Pro</h3>
        <p>${S.profile.pro ? "You're a member. Delivery is free on every order." : "Free delivery on every order. Demo membership, no payment taken."}</p>
        <label class="switch row light"><input type="checkbox" data-action="toggle-pro" ${S.profile.pro ? "checked" : ""}><span class="track"><i></i></span>${S.profile.pro ? "Membership on" : "Turn on Pro"}</label>
      </div>
      <div class="card">
        <div class="card-head"><h3>Addresses</h3><button class="btn small ghost" data-action="open-address">${icon("plus")}Add</button></div>
        ${S.addresses.map(x => `<div class="addr-row ${x.id === S.addrId ? "on" : ""}">${icon(x.label === "Work" ? "store" : "home")}<span><b>${esc(x.label)}</b>${esc(x.building)}, ${esc(x.apt)}, ${esc(x.street)}, ${esc(x.city)}</span>
          ${x.id === S.addrId ? `<em>Default</em>` : `<button class="link" data-action="select-address" data-id="${x.id}">Use</button>`}
          <button class="round sm" data-action="delete-address" data-id="${x.id}" aria-label="Delete address">${icon("trash")}</button></div>`).join("") || `<p class="muted-sm">No saved addresses yet.</p>`}
      </div>
      <div class="card">
        <div class="card-head"><h3>Saved restaurants</h3><a class="link" href="#/browse?f=favs">See all</a></div>
        ${favs.map(r => `<a class="fav-row" href="#/r/${r.id}"><span class="mini-tile" style="--tile:${restaurantColor(r)}">${thumb(restaurantModel(r), r.image)}</span><b>${esc(r.name)}</b>${icon("right")}</a>`).join("") || `<p class="muted-sm">Tap the heart on a restaurant to save it.</p>`}
      </div>
      <a class="card link-card" href="#/rewards"><h3>${icon("gift")}${S.points} points</h3><p>${t.cur.name} member${t.next ? ` · ${t.next.at - S.lifetime} points to ${t.next.name}` : ""}</p></a>
      <div class="card">
        <h3>Demo data</h3>
        <p class="muted-sm">Everything is saved in this browser only. Reset to start fresh.</p>
        <button class="btn ghost danger" data-action="reset">Reset demo data</button>
      </div>
    </div>`;
}

/* --- Admin --- */
let adminTab = "orders";
function renderAdmin(){
  syncStatuses();
  const active = S.orders.filter(o => !["Completed", "Cancelled"].includes(o.status)).length;
  const sales = S.orders.filter(o => o.status !== "Cancelled").reduce((s, o) => s + o.total, 0);
  $("#page-admin").innerHTML = `
    <div class="page-head row"><div><h1>Admin</h1><p>Manage restaurants, menus and incoming orders.</p></div><a class="btn ghost" href="#/">View store</a></div>
    <div class="stats">
      <div class="stat"><span>Orders</span><b>${S.orders.length}</b></div>
      <div class="stat"><span>Active now</span><b>${active}</b></div>
      <div class="stat"><span>Sales</span><b>${money(sales)}</b></div>
      <div class="stat"><span>Restaurants · dishes</span><b>${S.restaurants.length} · ${S.dishes.length}</b></div>
    </div>
    ${segHTML("tab", [["orders", "Orders"], ["restaurants", "Restaurants"], ["menu", "Menu items"]], adminTab, "admin-tab")}
    <div class="admin-panel">${adminTab === "orders" ? adminOrders() : adminTab === "restaurants" ? adminRestaurants() : adminMenu()}</div>`;
}
function adminOrders(){
  if (!S.orders.length) return `<p class="muted-sm">No orders yet. Place one from the store to see it here.</p>`;
  return S.orders.map(o => `
    <div class="a-row">
      <div class="a-main"><b>#${String(o.id).slice(-6)} · ${esc(o.name)} · ${esc(restaurant(o.rid)?.name || o.rname)}</b>
        <small>${esc(o.method)} · ${esc(o.schedule)} · ${esc(o.payment)} · ${esc(o.date)} · ${esc(o.phone)}</small>
        <small>${o.method === "Pickup" ? "Pickup" : esc(`${o.buildingNumber}, ${o.aptNumber}, ${o.address}, ${o.city}`)}${o.notes ? " · Note: " + esc(o.notes) : ""}${o.contactless ? " · Contactless" : ""}${o.cutlery ? " · Cutlery" : ""}</small>
        <small>${o.items.map(i => `${i.qty}× ${esc(i.name)}${i.options ? ` (${esc(i.options)})` : ""}`).join(" · ")}</small>
        ${o.issue ? `<small class="bad">Customer reported: ${esc(o.issue)}</small>` : ""}
      </div>
      <b>${money(o.total)}</b>
      <select data-order-status="${o.id}" aria-label="Status">${[...FLOW, "Cancelled"].map(s => `<option ${o.status === s ? "selected" : ""}>${s}</option>`).join("")}</select>
    </div>`).join("");
}
function adminRestaurants(){
  return `
    <form class="a-form" id="restaurant-form">
      <input type="hidden" id="ar-id">
      <input id="ar-name" placeholder="Restaurant name" required>
      <input id="ar-cuisine" placeholder="Cuisine (e.g. Burgers · American)" required>
      <input id="ar-desc" placeholder="Short description" required>
      <input id="ar-image" placeholder="Photo URL (optional, used if 3D is unavailable)">
      <input id="ar-eta" type="number" min="5" placeholder="Delivery minutes (blank = auto)">
      <input id="ar-fee" type="number" min="0" step="0.01" placeholder="Delivery fee $ (blank = auto)">
      <input id="ar-min" type="number" min="0" step="0.5" placeholder="Minimum order $ (blank = auto)">
      <select id="ar-offer"><option value="auto">Offer: automatic</option><option value="none">Offer: none</option><option value="freedel">Offer: free delivery</option><option value="pct10">Offer: 10% off</option><option value="pct20">Offer: 20% off</option></select>
      <label class="color-fld"><span>Tile colour</span><input id="ar-color" type="color" value="#F6C344"></label>
      <button class="btn primary" type="submit">Save restaurant</button>
    </form>
    ${S.restaurants.map(r => { const m = meta(r); return `
      <div class="a-row"><span class="mini-tile" style="--tile:${restaurantColor(r)}">${thumb(restaurantModel(r), r.image)}</span>
        <div class="a-main"><b>${esc(r.name)}</b><small>${esc(r.cuisine)} · ${m.etaLabel} · fee ${money(m.fee)} · min ${money(m.min)} · ${m.offer ? esc(m.offer.label) : "no offer"}${r.active ? "" : " · paused"}</small></div>
        <button class="btn small ghost" data-action="a-edit-r" data-id="${r.id}">${icon("edit")}Edit</button>
        <button class="btn small ghost" data-action="a-toggle-r" data-id="${r.id}">${r.active ? "Pause" : "Activate"}</button>
        <button class="btn small ghost danger" data-action="a-del-r" data-id="${r.id}">${icon("trash")}</button></div>`; }).join("")}`;
}
function adminMenu(){
  return `
    <form class="a-form" id="dish-form">
      <input type="hidden" id="ad-id">
      <select id="ad-rest" required>${S.restaurants.map(r => `<option value="${r.id}">${esc(r.name)}</option>`).join("")}</select>
      <input id="ad-name" placeholder="Dish name (the 3D model is picked from the name)" required>
      <select id="ad-cat">${CATEGORIES.map(c => `<option ${c === "Main Dishes" ? "selected" : ""}>${c}</option>`).join("")}</select>
      <input id="ad-price" type="number" min="0.01" step="0.01" placeholder="Price $" required>
      <input id="ad-was" type="number" min="0" step="0.01" placeholder="Was price $ (deals, optional)">
      <input id="ad-kcal" type="number" min="0" step="10" placeholder="Calories (optional)">
      <input id="ad-desc" placeholder="Description" required>
      <input id="ad-image" placeholder="Photo URL (optional)">
      <button class="btn primary" type="submit">Save menu item</button>
    </form>
    ${S.dishes.map(d => `
      <div class="a-row"><span class="mini-tile" style="--tile:${restaurant(d.restaurantId) ? restaurantColor(restaurant(d.restaurantId)) : "#ddd"}">${thumb(dishInfo(d).model, d.image)}</span>
        <div class="a-main"><b>${esc(d.name)}</b><small>${esc(restaurant(d.restaurantId)?.name || "No restaurant")} · ${esc(d.category)} · ${money(d.price)} · ${d.available ? "On menu" : "Hidden"}</small></div>
        <button class="btn small ghost" data-action="a-edit-d" data-id="${d.id}">${icon("edit")}Edit</button>
        <button class="btn small ghost" data-action="a-toggle-d" data-id="${d.id}">${d.available ? "Hide" : "Show"}</button>
        ${d.builder ? "" : `<button class="btn small ghost danger" data-action="a-del-d" data-id="${d.id}">${icon("trash")}</button>`}</div>`).join("")}`;
}

/* ---------- 8. Bag, item sheet, address sheet, dialogs ---------- */
function toast(msg){
  const el = $("#toast");
  el.textContent = msg;
  el.classList.remove("show"); void el.offsetWidth; el.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), 2600);
}

let confirmResolve = null;
function confirmBox({title, text, ok = "Continue", cancel = "Cancel", danger = false}){
  $("#confirm-body").innerHTML = `<h3>${esc(title)}</h3>${text ? `<p>${esc(text)}</p>` : ""}
    <div class="row end"><button class="btn ghost" data-action="confirm-no">${esc(cancel)}</button><button class="btn ${danger ? "danger-fill" : "primary"}" data-action="confirm-yes">${esc(ok)}</button></div>`;
  openOverlay("confirm-sheet");
  return new Promise(res => { confirmResolve = res; });
}
function settleConfirm(v){
  closeOverlay("confirm-sheet");
  if (confirmResolve){ const r = confirmResolve; confirmResolve = null; r(v); }
}

function openOverlay(id){
  const el = $("#" + id); if (!el) return;
  el.classList.remove("hidden", "closing");
  document.body.classList.add("locked");
  requestAnimationFrame(() => el.classList.add("open"));
}
function closeOverlay(id){
  const el = $("#" + id); if (!el || el.classList.contains("hidden")) return;
  el.classList.remove("open"); el.classList.add("closing");
  setTimeout(() => { el.classList.add("hidden"); el.classList.remove("closing"); if (!$$(".overlay:not(.hidden)").length) document.body.classList.remove("locked"); }, REDUCED ? 0 : 260);
  if (id === "item-sheet"){ F3D.stopItem(); itemState = null; }
}
function closeAll(){ ["item-sheet", "address-sheet", "bag-drawer"].forEach(closeOverlay); if (confirmResolve) settleConfirm(false); }

async function addLine(d, sel, qty = 1, note = "", srcImg){
  if (!d || !d.available) return false;
  const r = restaurant(d.restaurantId);
  if (!r || !r.active){ toast("This restaurant isn't taking orders right now."); return false; }
  if (S.bag.lines.length && S.bag.rid && S.bag.rid !== d.restaurantId){
    const ok = await confirmBox({title: "Start a new bag?", text: `Your bag has items from ${restaurant(S.bag.rid)?.name || "another restaurant"}. Adding this will clear them.`, ok: "Start new bag"});
    if (!ok) return false;
    S.bag.lines = [];
  }
  S.bag.rid = d.restaurantId;
  const key = lineKey(d.id, sel, note);
  const ex = S.bag.lines.find(l => l.key === key);
  if (ex) ex.qty += qty;
  else S.bag.lines.push({key, dishId: d.id, qty, sel: JSON.parse(JSON.stringify(sel)), note: note.trim()});
  save();
  flyToBag(srcImg);
  updateBagUI();
  toast(`Added ${qty > 1 ? qty + " × " : ""}${d.name}`);
  return true;
}
function changeLine(key, delta){
  const l = S.bag.lines.find(x => x.key === key); if (!l) return;
  l.qty += delta;
  if (l.qty <= 0) S.bag.lines = S.bag.lines.filter(x => x !== l);
  if (!S.bag.lines.length){ S.bag.rid = null; }
  save(); updateBagUI();
}
function quickAdd(id, btn){
  const d = dish(id); if (!d) return;
  if (d.builder){ openItem(id); return; }
  const img = btn?.closest(".d-card, .deal-card")?.querySelector("img.thumb");
  addLine(d, defaultSel(d), 1, "", img);
}
function dishDec(id){
  const lines = S.bag.lines.filter(l => l.dishId === id);
  const l = lines[lines.length - 1]; if (l) changeLine(l.key, -1);
}

function updateBagUI(){
  const t = totals(), n = bagCount();
  $("#bag-count").textContent = n;
  $("#bag-total").textContent = money(t.sub);
  $(".bag-btn").classList.toggle("has", n > 0);
  $$("[data-stepper]").forEach(slot => { const d = dish(slot.dataset.stepper); if (d) slot.innerHTML = stepperHTML(d); });
  renderMiniBag();
  if (!$("#bag-drawer").classList.contains("hidden")) renderBagDrawer();
  if (current.name === "checkout"){ if (!n) renderCheckout(); else renderCoSide(); }
  const fb = $("#float-bag");
  const showFloat = n > 0 && ["home", "browse", "r", "deals"].includes(current.name);
  fb.classList.toggle("hidden", !showFloat);
  if (showFloat) fb.innerHTML = `<span class="fb-count">${n}</span><span>View bag</span><b>${money(t.sub)}</b>`;
  $("#points-badge").textContent = S.points;
  hydrateThumbs();
}
function bumpBag(){ const b = $(".bag-btn"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }

function renderBagDrawer(){
  const t = totals(), el = $("#bag-body");
  if (!t.rows.length){
    el.innerHTML = `<div class="drawer-head"><h3>Your bag</h3><button class="round" data-action="close" aria-label="Close">${icon("close")}</button></div>
      ${emptyState("bag", "Your bag is empty", "Find something tasty and it'll show up here.", `<a class="btn primary" href="#/browse">Browse restaurants</a>`)}`;
    return;
  }
  el.innerHTML = `
    <div class="drawer-head"><div><h3>Your bag</h3><p class="muted-sm">${esc(t.r?.name || "")} · ${S.mode}</p></div><button class="round" data-action="close" aria-label="Close">${icon("close")}</button></div>
    <div class="drawer-lines">${bagLinesHTML(t, false)}</div>
    <div class="drawer-foot">
      ${minBar(t)}
      <div class="sum-row"><span>Subtotal</span><b>${money(t.sub)}</b></div>
      ${t.offer ? `<div class="sum-row good"><span>${esc(t.offerLabel)}</span><b>−${money(t.offer)}</b></div>` : ""}
      <a class="btn primary full big ${t.short ? "disabled" : ""}" href="#/checkout" ${t.short ? 'aria-disabled="true" data-action="need-min"' : ""}>Go to checkout ${icon("arrow")}</a>
      <button class="link danger" data-action="clear-bag">Clear bag</button>
    </div>`;
  hydrateThumbs();
}

/* --- Item sheet --- */
let itemState = null;
function openItem(id){
  const d = dish(id); if (!d) return;
  const r = restaurant(d.restaurantId);
  const info = dishInfo(d);
  itemState = {id, sel: d.builder && current.name === "home" ? JSON.parse(JSON.stringify(HB.sel)) : defaultSel(d), qty: 1};
  $("#item-sheet-body").innerHTML = `
    <button class="round sheet-x" data-action="close" aria-label="Close">${icon("close")}</button>
    <div class="item-grid">
      <div class="item-stage" style="--tile:${r ? restaurantColor(r) : "#F6C344"}">
        <div class="gl-slot" data-gl="item"></div>
        ${thumb(info.model, d.image, "stage-fallback")}
        <span class="stage-hint">${icon("spin")}Drag to spin</span>
      </div>
      <div class="item-info">
        <p class="muted-sm">${esc(r?.name || "")}</p>
        <h2>${esc(d.name)}</h2>
        <p>${esc(d.description)}</p>
        <div class="item-meta"><span>${info.kcal} kcal</span>${info.veg ? `<span class="tag veg">${icon("leaf")}Veg</span>` : ""}${info.spicy ? `<span class="tag spicy">${icon("flame")}Spicy</span>` : ""}${d.was ? `<span class="tag hot">Save ${money(d.was - d.price)}</span>` : ""}</div>
        <div id="item-groups"></div>
        <label class="fld"><span>Special instructions</span><textarea id="item-note" rows="2" maxlength="120" placeholder="Anything the kitchen should know?"></textarea></label>
      </div>
    </div>
    <div class="item-foot">
      <div class="stepper big"><button data-action="item-qty" data-d="-1" aria-label="Less">${icon("minus")}</button><span id="item-qty">1</span><button data-action="item-qty" data-d="1" aria-label="More">${icon("plus")}</button></div>
      <button class="btn primary grow big" data-action="item-add" id="item-add"></button>
    </div>`;
  renderItemGroups();
  openOverlay("item-sheet");
  hydrateThumbs();
  F3D.mountItem(d, itemState.sel);
}
function renderItemGroups(){
  const d = dish(itemState.id);
  $("#item-groups").innerHTML = groupsFor(d).filter(g => groupVisible(g, itemState.sel)).map(g => {
    const hint = g.type === "one" ? "Pick 1" : g.max ? `Up to ${g.max}` : "Optional";
    return `<fieldset class="og"><legend>${g.title}<small>${hint}</small></legend>
      ${g.options.map(o => {
        const on = (itemState.sel[g.id] || []).includes(o.id);
        return `<label class="og-opt"><input type="${g.type === "one" ? "radio" : "checkbox"}" name="og-${g.id}" value="${o.id}" data-g="${g.id}" ${on ? "checked" : ""}><span class="mark"></span><span class="og-label">${esc(o.label)}</span>${o.price ? `<small>+${money(o.price)}</small>` : ""}</label>`;
      }).join("")}</fieldset>`;
  }).join("");
  updateItemFoot();
}
function updateItemFoot(){
  const d = dish(itemState.id);
  $("#item-qty").textContent = itemState.qty;
  $("#item-add").innerHTML = `Add ${itemState.qty} · ${money(unitPrice(d, itemState.sel) * itemState.qty)}`;
}

/* --- Address sheet --- */
let addrLabel = "Home";
function openAddress(){
  $("#address-sheet-body").innerHTML = `
    <button class="round sheet-x" data-action="close" aria-label="Close">${icon("close")}</button>
    <h2>Where to?</h2>
    <div class="addr-list">
      ${S.addresses.map(x => `<button class="addr-opt ${x.id === S.addrId && S.mode === "Delivery" ? "on" : ""}" data-action="select-address" data-id="${x.id}">${icon(x.label === "Work" ? "store" : "home")}<span><b>${esc(x.label)}</b>${esc(x.building)}, ${esc(x.apt)}, ${esc(x.street)}, ${esc(x.city)}</span>${x.id === S.addrId && S.mode === "Delivery" ? icon("check") : ""}</button>`).join("")}
      <button class="addr-opt ${S.mode === "Pickup" ? "on" : ""}" data-action="mode" data-mode="${S.mode === "Pickup" ? "Delivery" : "Pickup"}">${icon(S.mode === "Pickup" ? "bike" : "store")}<span><b>${S.mode === "Pickup" ? "Switch to delivery" : "I'll pick it up"}</b>${S.mode === "Pickup" ? "You're in pickup mode" : "Collect from the restaurant, no delivery fee"}</span></button>
    </div>
    <form id="address-form" class="addr-form">
      <h3>New address</h3>
      ${segHTML("label", [["Home", "Home"], ["Work", "Work"], ["Other", "Other"]], addrLabel, "addr-label")}
      <div class="grid-2"><label class="fld"><span>Building *</span><input id="na-building" required></label><label class="fld"><span>Floor / apt *</span><input id="na-apt" required></label></div>
      <label class="fld"><span>Street & area *</span><input id="na-street" required></label>
      <label class="fld"><span>City *</span><input id="na-city" required></label>
      <button class="btn primary full" type="submit">Save and deliver here</button>
    </form>`;
  openOverlay("address-sheet");
  syncSegs();
}
function updateAddressLabel(){
  const a = selectedAddress();
  $("#addr-caption").textContent = S.mode === "Pickup" ? "Pickup" : "Deliver to";
  $("#addr-label").textContent = S.mode === "Pickup" ? "From the restaurant" : a ? `${a.label} · ${a.street}` : "Choose an address";
}
function setMode(m){
  if (m === S.mode) return;
  S.mode = m; save();
  updateAddressLabel(); syncSegs();
  toast(m === "Pickup" ? "Pickup: no delivery fee or tip" : "Delivery is back on");
  refresh();
}

/* ---------- 9. Router + page transitions ---------- */
let current = {name: "home", id: null, params: new URLSearchParams()};
const PAGES = {home: renderHome, browse: renderBrowse, r: renderRestaurant, deals: renderDeals, rewards: renderRewards, checkout: renderCheckout, track: renderTrack, orders: renderOrders, account: renderAccount, admin: renderAdmin};
const PAGE_EL = {home: "page-home", browse: "page-browse", r: "page-restaurant", deals: "page-deals", rewards: "page-rewards", checkout: "page-checkout", track: "page-track", orders: "page-orders", account: "page-account", admin: "page-admin"};
const NAV_OF = {home: "home", browse: "browse", r: "browse", deals: "deals", rewards: "rewards", orders: "orders", track: "orders", account: "account"};

function parseHash(){
  const h = location.hash.replace(/^#\/?/, "");
  const [path, qs] = h.split("?");
  const parts = path.split("/").filter(Boolean);
  const name = PAGES[parts[0]] ? parts[0] : "home";
  return {name, id: parts[1] ? decodeURIComponent(parts[1]) : null, params: new URLSearchParams(qs || "")};
}
let firstRoute = true;
function route(){
  const rt = parseHash();
  const swap = () => {
    closeAll();
    current = rt;
    $$(".page").forEach(p => p.classList.toggle("active", p.id === PAGE_EL[rt.name]));
    try { PAGES[rt.name](rt); }
    catch (err){ console.error(err); $("#" + PAGE_EL[rt.name]).innerHTML = emptyState("alert", "Something went wrong on this page", String(err.message || err), `<a class="btn primary" href="#/">Go home</a>`); }
    $$("[data-nav]").forEach(a => a.classList.toggle("on", a.dataset.nav === NAV_OF[rt.name]));
    window.scrollTo(0, 0);
    afterRender();
    updateBagUI();
  };
  if (firstRoute){ firstRoute = false; swap(); return; }
  F3D.wipe(swap);
}
// Re-render the current page in place (keeps scroll position)
function refresh(){
  const y = window.scrollY;
  try { PAGES[current.name](current); } catch (err){ console.error(err); }
  afterRender(); updateBagUI();
  window.scrollTo(0, y);
}
function go(hash){ if (location.hash === hash) refresh(); else location.hash = hash; }

function afterRender(){
  syncSegs();
  hydrateThumbs();
  observeReveals();
}

/* Segmented controls: slide the thumb under the selected option */
function syncSegs(){
  $$(".seg").forEach(seg => {
    let on = $("button.on", seg);
    if (seg.classList.contains("mode-seg")){
      $$("button", seg).forEach(b => { const v = b.dataset.mode === S.mode; b.classList.toggle("on", v); b.setAttribute("aria-checked", v); });
      on = $("button.on", seg);
    }
    const th = $(".seg-thumb", seg);
    if (on && th){ th.style.width = on.offsetWidth + "px"; th.style.transform = `translateX(${on.offsetLeft}px)`; }
  });
}

/* Reveal-on-scroll */
let revealIO = null;
function observeReveals(){
  const els = $$(".rv:not(.in)");
  if (REDUCED || !("IntersectionObserver" in window)){ els.forEach(e => e.classList.add("in")); return; }
  if (!revealIO) revealIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add("in"); revealIO.unobserve(e.target); } }), {rootMargin: "0px 0px -6% 0px"});
  els.forEach((e, i) => { e.style.setProperty("--rv-delay", (i % 6) * 45 + "ms"); revealIO.observe(e); });
}

function countUp(el){
  if (!el) return;
  const to = Number(el.dataset.count) || 0;
  if (REDUCED){ el.textContent = to; return; }
  const t0 = performance.now();
  const step = now => { const p = Math.min(1, (now - t0) / 900); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

/* Images: 3D renders when available, otherwise photo, otherwise a coloured tile */
function hydrateThumbs(){ F3D.hydrate(); }
document.addEventListener("error", e => {
  const img = e.target;
  if (img.tagName !== "IMG" || !img.classList.contains("thumb")) return;
  img.classList.add("broken");
}, true);

/* Fly the item image into the bag button */
function flyToBag(img){
  const target = $(".bag-btn");
  if (!img || REDUCED || !img.animate || img.src === BLANK){ bumpBag(); return; }
  const a = img.getBoundingClientRect(), b = target.getBoundingClientRect();
  if (!a.width){ bumpBag(); return; }
  const c = img.cloneNode();
  c.className = "fly";
  Object.assign(c.style, {left: a.left + "px", top: a.top + "px", width: a.width + "px", height: a.height + "px"});
  document.body.appendChild(c);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  c.animate([
    {transform: "translate(0,0) scale(1)", opacity: 1},
    {transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 70}px) scale(.55) rotate(-10deg)`, opacity: 1, offset: 0.5},
    {transform: `translate(${dx}px, ${dy}px) scale(.12) rotate(14deg)`, opacity: 0.2}
  ], {duration: 700, easing: "cubic-bezier(.55,0,.25,1)"}).onfinish = () => { c.remove(); bumpBag(); };
}

/* Search popover (header + home) */
function renderSearch(box){
  const input = $("input", box), pop = $(".search-pop", box);
  const q = input.value.trim().toLowerCase();
  if (!q){ pop.classList.add("hidden"); return; }
  const live = liveRestaurants(), ids = new Set(live.map(r => r.id));
  const rs = live.filter(r => (r.name + " " + r.cuisine).toLowerCase().includes(q)).slice(0, 4);
  const ds = S.dishes.filter(d => d.available && ids.has(d.restaurantId) && (d.name + " " + d.description).toLowerCase().includes(q)).slice(0, 6);
  const cs = CUISINES.filter(c => c.name.toLowerCase().includes(q)).slice(0, 3);
  pop.innerHTML = (cs.length ? `<div class="sp-cuis">${cs.map(c => `<a href="#/browse?cuisine=${encodeURIComponent(c.name)}" class="chip">${c.name}</a>`).join("")}</div>` : "")
    + (rs.length ? `<h5>Restaurants</h5>${rs.map(r => `<a class="sp-item" href="#/r/${r.id}"><span class="mini-tile" style="--tile:${restaurantColor(r)}">${thumb(restaurantModel(r), r.image)}</span><span><b>${esc(r.name)}</b><small>${esc(r.cuisine)} · ${meta(r).etaLabel}</small></span></a>`).join("")}` : "")
    + (ds.length ? `<h5>Dishes</h5>${ds.map(d => `<a class="sp-item" href="#/r/${d.restaurantId}?item=${d.id}"><span class="mini-tile" style="--tile:${restaurantColor(restaurant(d.restaurantId))}">${thumb(dishInfo(d).model, d.image)}</span><span><b>${esc(d.name)}</b><small>${esc(restaurant(d.restaurantId)?.name)} · ${money(d.price)}</small></span></a>`).join("")}` : "")
    + (!rs.length && !ds.length && !cs.length ? `<p class="sp-none">No results for “${esc(input.value)}”</p>` : `<a class="sp-all" href="#/browse?q=${encodeURIComponent(input.value.trim())}">See all results ${icon("arrow")}</a>`);
  pop.classList.remove("hidden");
  hydrateThumbs();
}

/* ---------- 10. Events ---------- */
document.addEventListener("click", async e => {
  if (!e.target.closest("[data-search]")) $$(".search-pop").forEach(p => p.classList.add("hidden"));
  if (e.target.closest(".search-pop a")) $$(".search-pop").forEach(p => p.classList.add("hidden"));
  ripple(e);
  const el = e.target.closest("[data-action]");
  if (!el) return;
  const a = el.dataset.action, id = el.dataset.id;
  if (el.tagName === "A" || el.closest("a")) { if (a !== "close") e.preventDefault(); }
  if (el.matches("input")) return; // checkbox actions handled in "change"

  switch (a){
    case "close": closeAll(); break;
    case "confirm-yes": settleConfirm(true); break;
    case "confirm-no": settleConfirm(false); break;
    case "open-bag": renderBagDrawer(); openOverlay("bag-drawer"); break;
    case "open-address": openAddress(); break;
    case "mode": setMode(el.dataset.mode); if (!$("#address-sheet").classList.contains("hidden")) openAddress(); break;
    case "fav": {
      const on = !S.favs.includes(id);
      S.favs = on ? [...S.favs, id] : S.favs.filter(x => x !== id); save();
      $$(`.fav[data-id="${CSS.escape(id)}"]`).forEach(b => { b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); });
      toast(on ? "Saved to your restaurants" : "Removed from saved");
      if (current.name === "browse" && BROWSE.favs) renderBrowseGrid();
      if (current.name === "account") refresh();
      break;
    }
    case "open-item": openItem(id); break;
    case "quick-add": quickAdd(id, el); break;
    case "dish-dec": dishDec(id); break;
    case "line-inc": changeLine(el.dataset.key, 1); break;
    case "line-dec": changeLine(el.dataset.key, -1); break;
    case "clear-bag": if (await confirmBox({title: "Clear your bag?", ok: "Clear", danger: true})){ S.bag = {rid: null, lines: []}; save(); updateBagUI(); } break;
    case "need-min": toast(`Add ${money(totals().short)} more to reach the minimum order.`); break;
    case "item-qty": itemState.qty = clamp(itemState.qty + Number(el.dataset.d), 1, 20); updateItemFoot(); break;
    case "item-add": {
      const d = dish(itemState.id);
      const img = $("#item-sheet .item-stage canvas") ? null : $("#item-sheet img.thumb");
      if (await addLine(d, itemState.sel, itemState.qty, $("#item-note").value, img)) closeOverlay("item-sheet");
      break;
    }
    case "build-opt": {
      const g = BUILDER_GROUPS.find(x => x.id === el.dataset.g), o = el.dataset.o;
      if (g.type === "one") HB.sel[g.id] = [o];
      else HB.sel[g.id] = HB.sel[g.id].includes(o) ? HB.sel[g.id].filter(x => x !== o) : [...HB.sel[g.id], o];
      renderBuilderControls();
      F3D.updateBuilder(HB.sel);
      break;
    }
    case "build-qty": HB.qty = clamp(HB.qty + Number(el.dataset.d), 1, 10); renderBuilderControls(); break;
    case "build-add": addLine(dish("build"), HB.sel, HB.qty, "", $("#builder .stage-fallback")); break;
    case "rail": { const r = document.getElementById(el.dataset.target); r?.scrollBy({left: Number(el.dataset.dir) * r.clientWidth * 0.85, behavior: "smooth"}); break; }
    case "browse-cuisine": BROWSE.cuisine = el.dataset.c; $$(".cats.small .cat").forEach(c => c.classList.toggle("on", c.dataset.c === BROWSE.cuisine)); browseToHash(); renderBrowseGrid(); break;
    case "browse-filter": { const k = el.dataset.k; BROWSE[k] = !BROWSE[k]; el.classList.toggle("on", BROWSE[k]); el.setAttribute("aria-pressed", BROWSE[k]); browseToHash(); renderBrowseGrid(); break; }
    case "browse-reset": go("#/browse"); break;
    case "scroll-sec": { const s = document.getElementById(el.dataset.sec); if (s) window.scrollTo({top: s.getBoundingClientRect().top + window.scrollY - menuOffset(), behavior: REDUCED ? "auto" : "smooth"}); break; }
    case "apply-code": applyCode(el.dataset.code); break;
    case "apply-code-input": applyCode($("#promo-input")?.value); break;
    case "remove-code": S.promo = null; save(); renderCoSide(); break;
    case "redeem": S.reward = id; save(); toast("Reward added to your next checkout"); refresh(); break;
    case "unredeem": S.reward = null; save(); refresh(); break;
    case "tip": S.tip = Number(el.dataset.v); save(); $$(".tips .chip").forEach(c => c.classList.toggle("on", c === el)); renderCoSide(); break;
    case "use-address": S.addrId = id; save(); updateAddressLabel(); fillCoAddress(); $$(".addr-chips .chip").forEach(c => c.classList.toggle("on", c === el)); break;
    case "select-address": S.addrId = id; if (S.mode === "Pickup") S.mode = "Delivery"; save(); updateAddressLabel(); closeAll(); toast("Delivery address updated"); refresh(); break;
    case "delete-address": S.addresses = S.addresses.filter(x => x.id !== id); if (S.addrId === id) S.addrId = S.addresses[0]?.id || null; save(); updateAddressLabel(); refresh(); break;
    case "addr-label": addrLabel = el.dataset.label; $$("#address-form .seg button").forEach(b => b.classList.toggle("on", b === el)); syncSegs(); break;
    case "orders-tab": ordersTab = el.dataset.tab; renderOrders(); afterRender(); break;
    case "admin-tab": adminTab = el.dataset.tab; renderAdmin(); afterRender(); break;
    case "reorder": reorder(id); break;
    case "rate": { const o = S.orders.find(x => String(x.id) === id); if (o){ o.rating = Number(el.dataset.n); save(); toast("Thanks for rating!"); current.name === "track" ? updateTrack(o.id) : refresh(); } break; }
    case "report": { const o = S.orders.find(x => String(x.id) === id); if (o){ o.issue = el.dataset.issue; save(); updateTrack(o.id); toast("Reported. The restaurant will look into it (demo)."); } break; }
    case "demo": toast(el.dataset.msg); break;
    case "reset": if (await confirmBox({title: "Reset demo data?", text: "Orders, bag, addresses, points and admin changes will be cleared.", ok: "Reset", danger: true})){ localStorage.removeItem(STORE_KEY); location.hash = "#/"; location.reload(); } break;
    case "a-edit-r": adminEditRestaurant(id); break;
    case "a-toggle-r": { const r = restaurant(id); r.active = !r.active; save(); refresh(); break; }
    case "a-del-r": if (await confirmBox({title: "Delete restaurant?", text: "Its menu items will be deleted too.", ok: "Delete", danger: true})){ S.restaurants = S.restaurants.filter(r => r.id !== id); S.dishes = S.dishes.filter(d => d.restaurantId !== id); S.favs = S.favs.filter(f => f !== id); if (S.bag.rid === id) S.bag = {rid: null, lines: []}; save(); refresh(); } break;
    case "a-edit-d": adminEditDish(id); break;
    case "a-toggle-d": { const d = dish(id); d.available = !d.available; save(); refresh(); break; }
    case "a-del-d": if (await confirmBox({title: "Delete menu item?", ok: "Delete", danger: true})){ S.dishes = S.dishes.filter(d => d.id !== id); S.bag.lines = S.bag.lines.filter(l => l.dishId !== id); if (!S.bag.lines.length) S.bag.rid = null; save(); refresh(); } break;
  }
});

// keyboard access for clickable cards
document.addEventListener("keydown", e => {
  if (e.key === "Escape"){ closeAll(); $$(".search-pop").forEach(p => p.classList.add("hidden")); }
  if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-action='open-item']")){ e.preventDefault(); openItem(e.target.dataset.id); }
  if (e.key === "Enter" && e.target.id === "promo-input"){ e.preventDefault(); applyCode(e.target.value); }
  if (e.key === "Enter" && e.target.closest("[data-search]")){
    e.preventDefault();
    const v = e.target.value.trim();
    $$(".search-pop").forEach(p => p.classList.add("hidden"));
    e.target.blur();
    go("#/browse" + (v ? "?q=" + encodeURIComponent(v) : ""));
  }
});

document.addEventListener("input", e => {
  const t = e.target;
  if (t.closest("[data-search]") && t.matches("input")) renderSearch(t.closest("[data-search]"));
  if (t.id === "browse-q"){ BROWSE.q = t.value; browseToHash(); renderBrowseGrid(); }
  if (t.id === "menu-q") renderMenuSections();
  if (t.closest(".co-form") && t.classList.contains("bad") && t.value.trim()) { t.classList.remove("bad"); t.closest(".fld")?.classList.remove("bad"); }
});

document.addEventListener("change", e => {
  const t = e.target;
  if (t.id === "browse-sort"){ BROWSE.sort = t.value; browseToHash(); renderBrowseGrid(); }
  if (t.id === "veg-only"){ menuVegOnly = t.checked; renderMenuSections(); }
  if (t.name === "when") $("#co-slot-wrap")?.classList.toggle("hidden", t.value !== "later");
  if (t.id === "co-reward"){ S.reward = t.value || null; save(); renderCoSide(); }
  if (t.dataset.action === "toggle-pro"){ S.profile.pro = t.checked; save(); toast(t.checked ? "Pro is on: free delivery everywhere" : "Pro membership turned off"); refresh(); }
  if (t.matches("[data-order-status]")){ const o = S.orders.find(x => String(x.id) === t.dataset.orderStatus); if (o){ o.status = t.value; o.manual = true; save(); toast("Order status updated"); renderAdmin(); afterRender(); } }
  if (t.dataset.g && itemState){
    const d = dish(itemState.id), g = groupsFor(d).find(x => x.id === t.dataset.g);
    if (g.type === "one") itemState.sel[g.id] = [t.value];
    else {
      let cur = itemState.sel[g.id] || [];
      cur = t.checked ? [...cur, t.value] : cur.filter(x => x !== t.value);
      if (g.max && cur.length > g.max){ t.checked = false; cur = cur.filter(x => x !== t.value); toast(`You can pick up to ${g.max}`); }
      itemState.sel[g.id] = cur;
    }
    const visibleCount = groupsFor(d).filter(x => groupVisible(x, itemState.sel)).length;
    if (visibleCount !== $$("#item-groups fieldset").length) renderItemGroups(); else updateItemFoot();
    if (d.builder) F3D.updateItem(d, itemState.sel);
  }
});

document.addEventListener("submit", e => {
  const f = e.target;
  e.preventDefault();
  if (f.id === "co-form") placeOrder();
  if (f.id === "profile-form"){ S.profile.name = $("#pf-name").value.trim(); S.profile.phone = $("#pf-phone").value.trim(); save(); toast("Profile saved"); }
  if (f.id === "address-form"){
    const vals = ["building", "apt", "street", "city"].map(k => $("#na-" + k).value.trim());
    if (vals.some(v => !v)){ toast("Please fill in every address field."); return; }
    const a = {id: uid("a"), label: addrLabel, building: vals[0], apt: vals[1], street: vals[2], city: vals[3]};
    S.addresses.push(a); S.addrId = a.id; S.mode = "Delivery"; save();
    updateAddressLabel(); closeAll(); toast(`Delivering to ${a.label}`); refresh();
  }
  if (f.id === "restaurant-form") adminSaveRestaurant();
  if (f.id === "dish-form") adminSaveDish();
});

function menuOffset(){ return ($("#topbar")?.offsetHeight || 70) + ($("#menu-bar")?.offsetHeight || 56) + 8; }

function ripple(e){
  const b = e.target.closest(".btn, .chip, .add-btn, .stepper button, .fchip, .seg button");
  if (!b || REDUCED) return;
  const r = b.getBoundingClientRect(), s = document.createElement("span");
  const size = Math.max(r.width, r.height) * 1.6;
  s.className = "ripple";
  Object.assign(s.style, {width: size + "px", height: size + "px", left: (e.clientX - r.left - size / 2) + "px", top: (e.clientY - r.top - size / 2) + "px"});
  b.appendChild(s);
  setTimeout(() => s.remove(), 600);
}

function applyCode(code){
  code = String(code || "").trim().toUpperCase();
  if (!PROMO_CODES[code]){ toast("That code isn't valid."); $("#promo-input")?.classList.add("bad"); return; }
  S.promo = code; save();
  toast(`${code} applied: ${PROMO_CODES[code].label}`);
  if (current.name === "checkout") renderCoSide();
  if (current.name === "deals") refresh();
}

function fillCoAddress(){
  const a = selectedAddress(); if (!a || !$("#co-street")) return;
  $("#co-building").value = a.building; $("#co-apt").value = a.apt; $("#co-street").value = a.street; $("#co-city").value = a.city;
  $$(".co-form .bad").forEach(x => x.classList.remove("bad"));
}

function placeOrder(){
  const t = totals();
  if (!t.rows.length) return;
  if (t.short){ toast(`Add ${money(t.short)} more to reach the minimum order.`); return; }
  const pickup = S.mode === "Pickup";
  const need = ["co-name", "co-phone", ...(pickup ? [] : ["co-building", "co-apt", "co-street", "co-city"])];
  let bad = null;
  need.forEach(id => {
    const el = $("#" + id), v = el.value.trim();
    const wrong = !v || (id === "co-phone" && !/^[0-9+() -]{8,18}$/.test(v));
    el.classList.toggle("bad", wrong); el.closest(".fld")?.classList.toggle("bad", wrong);
    if (wrong && !bad) bad = el;
  });
  if (bad){
    $("#co-error").textContent = bad.id === "co-phone" && bad.value.trim() ? "Check your phone number (8–18 digits)." : "Fill in the highlighted fields.";
    bad.focus({preventScroll: true});
    bad.scrollIntoView({behavior: REDUCED ? "auto" : "smooth", block: "center"});
    return;
  }
  $("#co-error").textContent = "";
  const v = id => ($("#" + id)?.value || "").trim();
  const when = $("input[name='when']:checked")?.value;
  const now = Date.now();
  const order = {
    id: now, createdAt: now, rid: t.r.id, rname: t.r.name,
    name: v("co-name"), phone: v("co-phone"),
    buildingNumber: pickup ? "" : v("co-building"), aptNumber: pickup ? "" : v("co-apt"),
    address: pickup ? "" : v("co-street"), city: pickup ? "" : v("co-city"),
    notes: v("co-notes"), method: S.mode,
    schedule: when === "later" ? v("co-slot") : "ASAP",
    payment: $("input[name='pay']:checked")?.value || "Cash",
    contactless: !!$("#co-contactless")?.checked, cutlery: !!$("#co-cutlery")?.checked,
    items: t.rows.map(x => ({id: x.dish.id, name: x.dish.name, restaurant: t.r.name, price: x.unit, qty: x.line.qty, options: selLabel(x.dish, x.line.sel, x.line.note), sel: x.line.sel, note: x.line.note})),
    subtotal: t.sub, discount: t.offer + t.promo + t.reward, promoCode: t.promo || (S.promo === "FREEDEL" && t.feeNote === "FREEDEL") ? S.promo : null,
    reward: t.rewardObj && !t.rewardNote ? t.rewardObj.id : null,
    deliveryFee: t.fee, serviceFee: t.service, tip: t.tip, tax: t.tax, total: t.total,
    eta: t.m.eta, date: new Date(now).toLocaleString([], {dateStyle: "medium", timeStyle: "short"}),
    status: "Received", manual: false, rating: 0, issue: null, pointsEarned: t.earn
  };
  S.orders.unshift(order);
  const day = new Date(now).toLocaleDateString();
  if (order.reward){ const rw = REWARDS.find(x => x.id === order.reward); S.points -= rw.pts; S.pointsLog.unshift({text: `Used: ${rw.title}`, pts: -rw.pts, date: day}); }
  S.points += t.earn; S.lifetime += t.earn;
  S.pointsLog.unshift({text: `Order at ${t.r.name}`, pts: t.earn, date: day});
  S.profile.name = order.name; S.profile.phone = order.phone;
  if (!pickup && $("#co-save")?.checked && !S.addresses.some(a => a.street === order.address && a.building === order.buildingNumber)){
    const a = {id: uid("a"), label: S.addresses.length ? "Other" : "Home", building: order.buildingNumber, apt: order.aptNumber, street: order.address, city: order.city};
    S.addresses.push(a); S.addrId = a.id;
  }
  S.bag = {rid: null, lines: []}; S.promo = null; S.reward = null;
  save();
  updateAddressLabel();
  toast(`Order placed. +${t.earn} points`);
  go("#/track/" + order.id);
}

async function reorder(id){
  const o = S.orders.find(x => String(x.id) === String(id)); if (!o) return;
  const items = o.items.map(i => ({i, d: dish(i.id)})).filter(x => x.d && x.d.available);
  if (!items.length){ toast("Those items aren't available any more."); return; }
  const rid = items[0].d.restaurantId;
  if (S.bag.lines.length && S.bag.rid !== rid){
    if (!(await confirmBox({title: "Replace your bag?", text: "Your bag has items from another restaurant.", ok: "Replace"}))) return;
    S.bag.lines = [];
  }
  S.bag.rid = rid;
  items.forEach(({i, d}) => {
    const sel = i.sel || defaultSel(d), key = lineKey(d.id, sel, i.note || "");
    const ex = S.bag.lines.find(l => l.key === key);
    if (ex) ex.qty += i.qty; else S.bag.lines.push({key, dishId: d.id, qty: i.qty, sel, note: i.note || ""});
  });
  save(); updateBagUI(); bumpBag();
  renderBagDrawer(); openOverlay("bag-drawer");
}

/* --- Admin forms --- */
function adminEditRestaurant(id){
  const r = restaurant(id); if (!r) return;
  $("#ar-id").value = r.id; $("#ar-name").value = r.name; $("#ar-cuisine").value = r.cuisine; $("#ar-desc").value = r.description;
  $("#ar-image").value = r.image || ""; $("#ar-eta").value = r.eta ?? ""; $("#ar-fee").value = r.fee ?? ""; $("#ar-min").value = r.min ?? "";
  $("#ar-offer").value = r.offer || "auto"; $("#ar-color").value = restaurantColor(r);
  $("#restaurant-form").scrollIntoView({behavior: "smooth", block: "center"});
}
function adminSaveRestaurant(){
  const id = $("#ar-id").value || uid("r");
  const old = restaurant(id);
  const r = {
    ...(old || {active: true}), id,
    name: $("#ar-name").value.trim(), cuisine: $("#ar-cuisine").value.trim(), description: $("#ar-desc").value.trim(),
    image: $("#ar-image").value.trim(), color: $("#ar-color").value,
    eta: num($("#ar-eta").value) ?? undefined, fee: num($("#ar-fee").value) ?? undefined, min: num($("#ar-min").value) ?? undefined,
    offer: $("#ar-offer").value === "auto" ? undefined : $("#ar-offer").value
  };
  if (old) S.restaurants = S.restaurants.map(x => x.id === id ? r : x); else S.restaurants.push(r);
  save(); toast("Restaurant saved"); refresh();
}
function adminEditDish(id){
  const d = dish(id); if (!d) return;
  $("#ad-id").value = d.id; $("#ad-rest").value = d.restaurantId; $("#ad-name").value = d.name; $("#ad-cat").value = d.category;
  $("#ad-price").value = d.price; $("#ad-was").value = d.was ?? ""; $("#ad-kcal").value = d.kcal ?? ""; $("#ad-desc").value = d.description; $("#ad-image").value = d.image || "";
  $("#dish-form").scrollIntoView({behavior: "smooth", block: "center"});
}
function adminSaveDish(){
  const id = $("#ad-id").value || uid("d");
  const old = dish(id);
  const d = {
    ...(old || {available: true}), id,
    restaurantId: $("#ad-rest").value, name: $("#ad-name").value.trim(), category: $("#ad-cat").value,
    price: Number($("#ad-price").value), was: num($("#ad-was").value) ?? undefined, kcal: num($("#ad-kcal").value) ?? undefined,
    description: $("#ad-desc").value.trim(), image: $("#ad-image").value.trim()
  };
  if (old) S.dishes = S.dishes.map(x => x.id === id ? d : x); else S.dishes.push(d);
  save(); toast("Menu item saved"); refresh();
}

/* Header: shrink on scroll; home builder reacts to scroll */
window.addEventListener("scroll", () => {
  $("#topbar").classList.toggle("scrolled", window.scrollY > 8);
  F3D.onScroll();
}, {passive: true});
window.addEventListener("resize", () => { syncSegs(); moveInk(); });
window.addEventListener("hashchange", route);

/* ---------- 11. 3D (three.js) ---------- */
const F3D = (() => {
  const CDNS = [
    "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",
    "https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js",
    "https://unpkg.com/three@0.128.0/build/three.min.js"
  ];
  let T = null, failed = false;
  const cache = new Map();
  const queue = [];
  let pumping = false;
  let thumbR = null, thumbScene = null, thumbCam = null, thumbShadow = null;
  const canvases = {builder: makeCanvas(), item: makeCanvas(), map: makeCanvas()};
  const stages = {};
  let mapCtl = null, wipeCtl = null;
  let lastItem = null, lastMapPickup = false, mapProgress = {p: 0, status: "Received"};
  let sharedTex = {};

  function makeCanvas(){ const c = document.createElement("canvas"); c.className = "gl"; return c; }
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  /* --- loading --- */
  function loadScript(src){
    return new Promise(res => {
      const s = document.createElement("script");
      const timer = setTimeout(() => { s.remove(); res(false); }, 7000);
      s.src = src; s.async = true;
      s.onload = () => { clearTimeout(timer); res(!!window.THREE); };
      s.onerror = () => { clearTimeout(timer); s.remove(); res(false); };
      document.head.appendChild(s);
    });
  }
  async function init(){
    try{
      const test = document.createElement("canvas");
      if (!(test.getContext("webgl") || test.getContext("experimental-webgl"))) throw new Error("WebGL not supported");
      if (!window.THREE){ for (const src of CDNS){ if (await loadScript(src)) break; } }
      if (!window.THREE) throw new Error("three.js could not be loaded");
      T = window.THREE;
      setupThumbs();
      return true;
    } catch (err){
      console.info("3D disabled:", err.message);
      failed = true; T = null;
      return false;
    }
  }
  function remount(){
    hydrate();
    if ($('[data-gl="builder"]')) mountBuilder();
    if ($('[data-gl="map"]')) mountMap(lastMapPickup);
    if (lastItem && !$("#item-sheet").classList.contains("hidden")) mountItem(lastItem.d, lastItem.sel);
  }

  /* --- small helpers --- */
  function rng(seed){ let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function mat(color, rough = 0.6, extra = {}){ return new T.MeshStandardMaterial(Object.assign({color, roughness: rough, metalness: 0}, extra)); }
  function mesh(geo, color, rough, extra){ return new T.Mesh(geo, mat(color, rough, extra)); }
  function put(obj, x = 0, y = 0, z = 0){ obj.position.set(x, y, z); return obj; }
  const cyl = (rt, rb, h, s = 40, hs = 1, open = false, t0 = 0, tl = Math.PI * 2) => new T.CylinderGeometry(rt, rb, h, s, hs, open, t0, tl);
  const sph = (r, ws = 24, hs = 16) => new T.SphereGeometry(r, ws, hs);
  const box = (x, y, z) => new T.BoxGeometry(x, y, z);
  function lumpy(r, amp, detail, seed){
    const g = new T.IcosahedronGeometry(r, detail);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++){
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const n = Math.sin(x * 7.1 + seed) * Math.cos(y * 6.3 - seed) + Math.sin(z * 8.2 + seed * 0.7) * 0.6;
      const k = 1 + amp * n * 0.5;
      p.setXYZ(i, x * k, y * k, z * k);
    }
    g.computeVertexNormals();
    return g;
  }
  function capsule(r, len, color, rough = 0.6){
    const g = new T.Group();
    g.add(mesh(cyl(r, r, len, 16), color, rough));
    g.add(put(mesh(sph(r, 16, 10), color, rough), 0, len / 2, 0));
    g.add(put(mesh(sph(r, 16, 10), color, rough), 0, -len / 2, 0));
    return g;
  }
  function radialTexture(inner, outer){
    const c = document.createElement("canvas"); c.width = c.height = 128;
    const ctx = c.getContext("2d"), grd = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, inner); grd.addColorStop(1, outer);
    ctx.fillStyle = grd; ctx.fillRect(0, 0, 128, 128);
    const tex = new T.CanvasTexture(c); tex.__keep = true;
    return tex;
  }
  function stripeTexture(){
    if (sharedTex.stripes) return sharedTex.stripes;
    const c = document.createElement("canvas"); c.width = 256; c.height = 64;
    const ctx = c.getContext("2d");
    for (let i = 0; i < 16; i++){ ctx.fillStyle = i % 2 ? "#ffffff" : "#d93a2b"; ctx.fillRect(i * 16, 0, 16, 64); }
    const tex = new T.CanvasTexture(c); tex.__keep = true;
    sharedTex.stripes = tex;
    return tex;
  }
  function shadowMesh(){
    if (!sharedTex.shadow) sharedTex.shadow = radialTexture("rgba(40,30,10,0.42)", "rgba(40,30,10,0)");
    const m = new T.Mesh(new T.PlaneGeometry(2, 2), new T.MeshBasicMaterial({map: sharedTex.shadow, transparent: true, depthWrite: false}));
    m.rotation.x = -Math.PI / 2;
        return m;
  }
  function lights(scene){
    scene.add(new T.HemisphereLight(0xffffff, 0xd9cfb8, 1.0));
    const key = new T.DirectionalLight(0xffffff, 0.95); key.position.set(3, 6, 5); scene.add(key);
    const fill = new T.DirectionalLight(0xfff0d6, 0.35); fill.position.set(-5, 2, 2); scene.add(fill);
    const rim = new T.DirectionalLight(0xffffff, 0.45); rim.position.set(0, 3, -6); scene.add(rim);
  }
  function dispose(obj){
    obj.traverse(o => {
      if (o.geometry) o.geometry.dispose();
      if (o.material){
        (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => {
          if (m.map && !m.map.__keep) m.map.dispose();
          m.dispose();
        });
      }
    });
  }
  const easeOutBack = k => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };

  /* --- food models --- */
  const BUN = {brioche: 0xd8893a, sesame: 0xe6a24e, potato: 0xf0c47c};
  const SAUCE = {house: 0xef9a5c, bbq: 0x6b2a17, garlic: 0xf4ecd6, spicy: 0xe2572c};

  function burgerCfg(v, sel){
    if (v === "build" && sel){
      return {bun: sel.bun?.[0] || "brioche", patty: sel.patty?.[0] || "beef", patties: Number(sel.patties?.[0] || 1), cheese: Number(sel.cheese?.[0] ?? 1), top: new Set(sel.toppings || []), sauce: sel.sauce?.[0] || "house"};
    }
    return {
      beef: {bun: "sesame", patty: "beef", patties: 1, cheese: 1, top: new Set(["lettuce", "tomato", "onion", "pickles"]), sauce: "house"},
      double: {bun: "sesame", patty: "beef", patties: 2, cheese: 2, top: new Set(["lettuce", "pickles", "onion"]), sauce: "house"},
      smoky: {bun: "brioche", patty: "beef", patties: 1, cheese: 1, top: new Set(["bacon", "onion", "lettuce"]), sauce: "bbq"},
      chicken: {bun: "brioche", patty: "chicken", patties: 1, cheese: 0, top: new Set(["lettuce", "tomato"]), sauce: "garlic"},
      build: {bun: "brioche", patty: "beef", patties: 1, cheese: 1, top: new Set(["lettuce", "tomato", "pickles"]), sauce: "house"}
    }[v] || null;
  }

  function makeBurger(v, sel){
    const cfg = burgerCfg(v, sel) || burgerCfg("beef");
    const g = new T.Group(), layers = [];
    let y = 0;
    const push = (obj, h) => { obj.position.y += y + h / 2; obj.userData.baseY = obj.position.y; g.add(obj); layers.push(obj); y += h; };
    const R = rng(11);

    push(mesh(cyl(1.42, 1.32, 0.42), BUN[cfg.bun], 0.55), 0.42);

    for (let i = 0; i < cfg.patties; i++){
      if (cfg.patty === "chicken"){
        const geo = cyl(1.56, 1.48, 0.44, 36, 3);
        const p = geo.attributes.position;
        for (let k = 0; k < p.count; k++){
          const x = p.getX(k), yy = p.getY(k), z = p.getZ(k);
          const n = 1 + 0.06 * Math.sin(x * 9 + z * 7) * Math.cos(z * 8 - x * 5);
          p.setXYZ(k, x * n, yy + 0.04 * Math.sin(x * 11) * Math.cos(z * 9), z * n);
        }
        geo.computeVertexNormals();
        push(mesh(geo, 0xd2892f, 1), 0.44);
      } else {
        const geo = cyl(1.52, 1.52, 0.36, 40, 2);
        const p = geo.attributes.position;
        for (let k = 0; k < p.count; k++){
          const x = p.getX(k), yy = p.getY(k), z = p.getZ(k);
          const n = 1 + 0.03 * Math.sin(x * 7 + z * 5) * Math.cos(z * 6 - x * 3);
          p.setXYZ(k, x * n, yy + 0.02 * Math.sin(x * 9) * Math.cos(z * 8), z * n);
        }
        geo.computeVertexNormals();
        push(mesh(geo, 0x5c2e17, 0.95), 0.36);
      }
      const slices = cfg.cheese === 2 && cfg.patties === 1 ? 2 : (cfg.cheese >= 1 && i === 0) || (cfg.cheese === 2 && i === 1) ? 1 : 0;
      for (let s = 0; s < slices; s++){
        const cg = new T.BoxGeometry(3.05, 0.06, 3.05, 16, 1, 16);
        const p = cg.attributes.position;
        for (let k = 0; k < p.count; k++){ const x = p.getX(k), z = p.getZ(k), r = Math.hypot(x, z); if (r > 1.45) p.setY(k, p.getY(k) - (r - 1.45) * 0.55); }
        cg.computeVertexNormals();
        const c = mesh(cg, 0xf6b928, 0.4);
        c.rotation.y = Math.PI / 4 + s * 0.4;
        push(c, 0.06);
      }
    }
    if (cfg.top.has("bacon")){
      const bg = new T.Group();
      for (let s = 0; s < 2; s++){
        const geo = new T.BoxGeometry(2.7, 0.06, 0.42, 24, 1, 1);
        const p = geo.attributes.position;
        for (let k = 0; k < p.count; k++) p.setY(k, p.getY(k) + Math.sin(p.getX(k) * 4 + s) * 0.06);
        geo.computeVertexNormals();
        const m = mesh(geo, 0xa4402c, 0.7); m.position.z = s ? 0.35 : -0.3; m.rotation.y = s ? 0.35 : -0.25; bg.add(m);
      }
      push(bg, 0.12);
    }
    if (cfg.top.has("onion")){
      const og = new T.Group();
      [[-0.5, 0.2], [0.45, -0.35], [0.2, 0.6]].forEach(([x, z]) => { const t = mesh(new T.TorusGeometry(0.42, 0.06, 8, 28), 0xe7cfe8, 0.5); t.rotation.x = Math.PI / 2; og.add(put(t, x, 0, z)); });
      push(og, 0.1);
    }
    if (cfg.top.has("pickles")){
      const pg = new T.Group();
      [[-0.6, -0.2], [0.5, 0.4], [0.1, -0.7], [0.7, -0.4]].forEach(([x, z]) => pg.add(put(mesh(cyl(0.3, 0.3, 0.05, 20), 0x7da24a, 0.5), x, 0, z)));
      push(pg, 0.06);
    }
    if (cfg.top.has("jalapeno")){
      const jg = new T.Group();
      for (let k = 0; k < 6; k++){ const t = mesh(new T.TorusGeometry(0.16, 0.06, 8, 18), 0x3c8a35, 0.5); t.rotation.x = Math.PI / 2; jg.add(put(t, Math.cos(k) * 0.9, 0, Math.sin(k * 1.7) * 0.9)); }
      push(jg, 0.1);
    }
    if (cfg.top.has("tomato")){
      const tg = new T.Group();
      [[-0.55, 0.25], [0.6, -0.3], [0.1, 0.75]].forEach(([x, z]) => tg.add(put(mesh(cyl(0.62, 0.62, 0.13, 32), 0xd9352a, 0.35), x, 0, z)));
      push(tg, 0.13);
    }
    if (cfg.top.has("lettuce")){
      const geo = new T.CircleGeometry(1.8, 120);
      const p = geo.attributes.position;
      for (let k = 0; k < p.count; k++){
        const x = p.getX(k), yy = p.getY(k), r = Math.hypot(x, yy), a = Math.atan2(yy, x), f = r / 1.8;
        const grow = 1 + 0.05 * Math.sin(a * 9);
        p.setXYZ(k, x * grow, yy * grow, (Math.sin(a * 14) * 0.09 + Math.sin(a * 5) * 0.04) * f);
      }
      geo.computeVertexNormals();
      const l = mesh(geo, 0x6cc24a, 0.55, {side: T.DoubleSide});
      l.rotation.x = -Math.PI / 2;
      push(l, 0.12);
    }
    if (cfg.sauce && cfg.sauce !== "none"){
      const sg = new T.Group();
      sg.add(mesh(cyl(1.4, 1.4, 0.05, 40), SAUCE[cfg.sauce], 0.25));
      for (let k = 0; k < 6; k++){ const a = k * 1.05 + R(); const d = mesh(sph(0.11, 12, 8), SAUCE[cfg.sauce], 0.25); d.scale.set(1, 1.6, 1); sg.add(put(d, Math.cos(a) * 1.38, -0.08, Math.sin(a) * 1.38)); }
      push(sg, 0.05);
    }
    // top bun
    const top = new T.Group();
    const bunMat = mat(BUN[cfg.bun], cfg.bun === "brioche" ? 0.38 : 0.55);
    const baseB = new T.Mesh(cyl(1.5, 1.46, 0.2), bunMat); baseB.position.y = 0.1; top.add(baseB);
    const dome = new T.Mesh(new T.SphereGeometry(1.5, 40, 24, 0, Math.PI * 2, 0, Math.PI / 2), bunMat); dome.scale.y = 0.7; dome.position.y = 0.2; top.add(dome);
    if (cfg.bun === "sesame"){
      const sg = sph(1, 8, 6), sm = mat(0xfff4dc, 0.5);
      for (let k = 0; k < 34; k++){
        const polar = 0.15 + R() * 1.05, az = R() * Math.PI * 2;
        const s = new T.Mesh(sg, sm);
        s.position.set(Math.sin(polar) * Math.cos(az) * 1.52, 0.2 + Math.cos(polar) * 1.52 * 0.7, Math.sin(polar) * Math.sin(az) * 1.52);
        s.scale.set(0.07, 0.035, 0.035);
        s.lookAt(s.position.x * 2, s.position.y * 2, s.position.z * 2);
        top.add(s);
      }
    }
    top.children.forEach(c => { c.position.y -= 0.625; });
    push(top, 1.25);
    return {group: g, layers};
  }

  function makeFries(v){
    const g = new T.Group(), R = rng(5);
    if (v === "hash"){
      const sleeve = mesh(cyl(0.9, 0.9, 0.9, 4, 1, true), 0xf4efe4, 0.7, {side: T.DoubleSide}); sleeve.rotation.y = Math.PI / 4; sleeve.scale.set(1, 1, 0.45); g.add(sleeve);
      for (let i = 0; i < 3; i++){ const h = mesh(lumpy(0.5, 0.12, 2, i), 0xd9a24a, 0.9); h.scale.set(1.3, 0.35, 0.9); g.add(put(h, (i - 1) * 0.15, 0.35 + i * 0.18, (i - 1) * 0.05)); }
      return g;
    }
    const carton = mesh(cyl(0.8, 0.58, 1.1, 4, 1, true), 0xe0412f, 0.55, {side: T.DoubleSide}); carton.rotation.y = Math.PI / 4; g.add(carton);
    const band = mesh(cyl(0.74, 0.68, 0.2, 4, 1, true), 0xf6c344, 0.5, {side: T.DoubleSide}); band.rotation.y = Math.PI / 4; band.position.y = -0.05; band.scale.setScalar(1.015); g.add(band);
    const fm = mat(0xf5c542, 0.7), fg = box(0.12, 1.25, 0.12);
    for (let i = 0; i < 18; i++){
      const f = new T.Mesh(fg, fm);
      f.position.set((R() - 0.5) * 0.75, 0.35 + R() * 0.35, (R() - 0.5) * 0.75);
      f.rotation.set((R() - 0.5) * 0.4, R() * 2, (R() - 0.5) * 0.4);
      g.add(f);
    }
    if (v === "loaded"){
      for (let i = 0; i < 6; i++){ const c = mesh(sph(0.2, 16, 10), 0xf2a51f, 0.3); c.scale.set(1.4, 0.5, 1.2); g.add(put(c, (R() - 0.5) * 0.6, 1.05 + R() * 0.15, (R() - 0.5) * 0.6)); }
      for (let i = 0; i < 10; i++) g.add(put(mesh(box(0.06, 0.03, 0.06), 0x3f8f3a, 0.6), (R() - 0.5) * 0.7, 1.15 + R() * 0.1, (R() - 0.5) * 0.7));
    }
    return g;
  }

  function makeRings(){
    const g = new T.Group();
    [[0, 0, 0, 1.2], [0.45, 0.32, 0.25, 0.9], [-0.35, 0.55, -0.2, 1.5]].forEach(([x, y, z, rx], i) => {
      const t = mesh(new T.TorusGeometry(0.55, 0.2, 16, 40), i % 2 ? 0xd59a45 : 0xc9853a, 0.9);
      t.rotation.set(rx, i * 0.6, 0.3); g.add(put(t, x, y, z));
    });
    return g;
  }

  function makePizza(v){
    const g = new T.Group(), R = rng(9);
    g.add(put(mesh(cyl(1.85, 1.85, 0.12, 48), 0xb98252, 0.8), 0, -0.14, 0));
    g.add(mesh(cyl(1.62, 1.6, 0.16, 64), 0xe0a454, 0.75));
    g.add(put(mesh(cyl(1.46, 1.46, 0.03, 64), 0xc8372a, 0.5), 0, 0.09, 0));
    g.add(put(mesh(cyl(1.42, 1.42, 0.04, 64), 0xf6d06a, 0.45), 0, 0.11, 0));
    const spots = [];
    for (let i = 0; i < 12; i++){ const a = i * 2.4 + R() * 0.4, r = 0.35 + (i % 3) * 0.38; spots.push([Math.cos(a) * r, Math.sin(a) * r]); }
    if (v === "pepperoni"){
      spots.forEach(([x, z]) => g.add(put(mesh(cyl(0.2, 0.2, 0.04, 24), 0xb5291f, 0.45), x, 0.15, z)));
    } else if (v === "margherita"){
      spots.slice(0, 7).forEach(([x, z]) => { const m = mesh(sph(0.22, 16, 10), 0xfbf6ea, 0.5); m.scale.set(1, 0.3, 1); g.add(put(m, x, 0.14, z)); });
      spots.slice(5).forEach(([x, z]) => { const b = mesh(sph(0.13, 12, 8), 0x3e8f3a, 0.5); b.scale.set(1, 0.18, 0.6); b.rotation.y = x * 3; g.add(put(b, x * 0.8 + 0.2, 0.16, z * 0.8)); });
    } else if (v === "bbq"){
      spots.forEach(([x, z], i) => g.add(put(mesh(lumpy(0.13, 0.3, 1, i), 0x9b5a2b, 0.8), x, 0.17, z)));
      spots.slice(0, 6).forEach(([x, z]) => { const t = mesh(new T.TorusGeometry(0.14, 0.035, 6, 18), 0x8f3a7a, 0.5); t.rotation.x = Math.PI / 2; g.add(put(t, z * 0.9, 0.15, x * 0.9)); });
    } else {
      spots.forEach(([x, z], i) => { const m = mesh(sph(0.2, 16, 10), i % 2 ? 0xfbf3df : 0xf2b04a, 0.45); m.scale.set(1, 0.28, 1); g.add(put(m, x, 0.14, z)); });
    }
    return g;
  }

  function makeBread(v){
    const g = new T.Group(), R = rng(3);
    g.add(put(mesh(box(2.2, 0.03, 1.6), 0xf4efe4, 0.8), 0, -0.18, 0));
    for (let i = 0; i < 5; i++){
      const s = capsule(0.17, 1.4, v === "cinnamon" ? 0xc0763a : 0xdfa458, 0.75);
      s.rotation.z = Math.PI / 2; s.rotation.y = (R() - 0.5) * 0.15;
      g.add(put(s, 0, 0, (i - 2) * 0.32));
      for (let k = 0; k < 6; k++) g.add(put(mesh(box(0.05, 0.03, 0.05), v === "cinnamon" ? 0xfdf8ee : 0x4d8f3a, 0.6), (R() - 0.5) * 1.3, 0.16, (i - 2) * 0.32 + (R() - 0.5) * 0.1));
    }
    return g;
  }

  function makeBucket(){
    const g = new T.Group(), R = rng(4);
    const b = new T.Mesh(cyl(1.0, 0.75, 1.3, 40, 1, true), new T.MeshStandardMaterial({map: stripeTexture(), roughness: 0.6, side: T.DoubleSide}));
    g.add(b);
    g.add(put(mesh(cyl(0.75, 0.75, 0.04, 32), 0xffffff, 0.6), 0, -0.65, 0));
    const rim = mesh(new T.TorusGeometry(1.0, 0.05, 8, 48), 0xffffff, 0.5); rim.rotation.x = Math.PI / 2; g.add(put(rim, 0, 0.65, 0));
    [[0, 0.85, 0], [-0.45, 0.72, 0.3], [0.45, 0.74, -0.2], [0.2, 0.7, 0.5], [-0.3, 0.75, -0.45], [0.55, 0.68, 0.35]].forEach(([x, y, z], i) => {
      const p = mesh(lumpy(0.4, 0.22, 1, i * 3), i % 2 ? 0xc9802f : 0xd38f3b, 0.95);
      p.scale.set(1, 0.85, 1.15); p.rotation.set(R(), R() * 3, R());
      g.add(put(p, x, y, z));
    });
    const bone = new T.Group();
    bone.add(mesh(cyl(0.06, 0.06, 0.5, 10), 0xf4efe4, 0.5));
    bone.add(put(mesh(sph(0.1, 10, 8), 0xf4efe4, 0.5), 0, 0.27, 0));
    bone.rotation.z = -0.7; g.add(put(bone, 0.25, 1.15, 0.05));
    return g;
  }

  function makeNuggets(){
    const g = new T.Group();
    g.add(put(mesh(box(1.9, 0.3, 1.3), 0xe0412f, 0.55), 0, -0.15, 0));
    g.add(put(mesh(box(1.7, 0.05, 1.1), 0xf4efe4, 0.7), 0, 0.02, 0));
    [[-0.5, -0.2], [0.05, -0.25], [0.55, -0.15], [-0.3, 0.25], [0.3, 0.25]].forEach(([x, z], i) => {
      const n = mesh(lumpy(0.3, 0.25, 1, i * 5), 0xd79a45, 0.95); n.scale.set(1.25, 0.6, 0.95); n.rotation.y = i;
      g.add(put(n, x, 0.18, z));
    });
    const cup = new T.Group();
    cup.add(mesh(cyl(0.28, 0.22, 0.26, 24), 0xffffff, 0.5));
    cup.add(put(mesh(cyl(0.25, 0.25, 0.02, 24), 0xc8372a, 0.3), 0, 0.12, 0));
    g.add(put(cup, 1.25, 0.0, 0.35));
    return g;
  }

  function makeWings(){
    const g = new T.Group();
    g.add(put(mesh(cyl(1.5, 1.4, 0.08, 48), 0xffffff, 0.4), 0, -0.25, 0));
    [[-0.5, 0.1, 0.4], [0.45, -0.3, -0.3], [0.5, 0.45, 2.1], [-0.4, -0.45, 1.2]].forEach(([x, z, ry], i) => {
      const w = new T.Group();
      const meat = mesh(lumpy(0.34, 0.2, 1, i * 7), 0xb5562a, 0.55); meat.scale.set(1, 0.85, 1.5); w.add(meat);
      w.add(put(mesh(cyl(0.06, 0.06, 0.4, 10), 0xf4efe4, 0.5), 0, 0, 0.6)).children[1].rotation.x = Math.PI / 2;
      w.rotation.y = ry; g.add(put(w, x, 0.05, z));
    });
    return g;
  }

  function cupBase(color, rTop = 0.6, rBot = 0.45, h = 1.4){
    const g = new T.Group();
    g.add(mesh(cyl(rTop, rBot, h, 40), color, 0.45));
    return g;
  }
  function straw(color, h = 1.3){ const s = mesh(cyl(0.05, 0.05, h, 10), color, 0.4); s.rotation.z = -0.22; return s; }

  function makeShake(v){
    const col = {strawberry: 0xf49ac1, chocolate: 0x7b4a2e, vanilla: 0xf6e5c2}[v] || 0xf6e5c2;
    const g = cupBase(col, 0.62, 0.45, 1.5);
    g.add(put(mesh(cyl(0.66, 0.64, 0.1, 40), 0xffffff, 0.4), 0, 0.72, 0));
    [[0, 0.95, 0, 0.5], [0.05, 1.28, 0, 0.36], [0, 1.52, 0.02, 0.22]].forEach(([x, y, z, r]) => g.add(put(mesh(sph(r, 24, 16), 0xfffaf0, 0.6), x, y, z)));
    g.add(put(mesh(sph(0.13, 16, 10), 0xc8102e, 0.25), 0.04, 1.78, 0.02));
    g.add(put(straw(0xe0412f, 1.5), 0.25, 1.35, -0.1));
    return g;
  }
  function makeCoffee(){
    const g = cupBase(0xf7f2ea, 0.58, 0.44, 1.3);
    g.add(put(mesh(cyl(0.56, 0.5, 0.45, 40), 0xb88a5a, 0.8), 0, -0.05, 0)).children[1].scale.setScalar(1.03);
    g.add(put(mesh(cyl(0.64, 0.64, 0.1, 40), 0xffffff, 0.4), 0, 0.7, 0));
    g.add(put(mesh(cyl(0.48, 0.58, 0.14, 40), 0xffffff, 0.4), 0, 0.82, 0));
    g.add(put(mesh(sph(0.12, 16, 10), 0x0e4b3a, 0.5), 0, -0.05, 0.56)).children[4].scale.set(1, 1, 0.2);
    return g;
  }
  function makeIced(v){
    const g = new T.Group();
    const [bot, top] = {caramel: [0x9b6535, 0xe8d2b0], matcha: [0x7fb24f, 0xedf1dc], coffee: [0x5e3a22, 0xd9bf99]}[v] || [0x5e3a22, 0xd9bf99];
    g.add(put(mesh(cyl(0.52, 0.42, 0.62, 32), bot, 0.4), 0, -0.4, 0));
    g.add(put(mesh(cyl(0.57, 0.52, 0.62, 32), top, 0.4), 0, 0.22, 0));
    for (let i = 0; i < 4; i++){ const c = mesh(box(0.26, 0.26, 0.26), 0xffffff, 0.1, {transparent: true, opacity: 0.55}); c.rotation.set(i, i * 2, 0); g.add(put(c, Math.cos(i * 1.6) * 0.25, 0.35 + (i % 2) * 0.15, Math.sin(i * 1.6) * 0.25)); }
    g.add(mesh(cyl(0.62, 0.46, 1.5, 40, 1, true), 0xffffff, 0.1, {transparent: true, opacity: 0.28, side: T.DoubleSide, depthWrite: false}));
    const lid = mesh(new T.SphereGeometry(0.63, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), 0xffffff, 0.1, {transparent: true, opacity: 0.3, depthWrite: false}); lid.scale.y = 0.45;
    g.add(put(lid, 0, 0.75, 0));
    g.add(put(straw(0x2f8a4f, 1.6), 0.2, 1.0, 0));
    return g;
  }
  function makeSoda(v){
    const col = {cola: 0xd93a2b, lemon: 0xf2cf3c, tea: 0xc98a3c, orange: 0xf39a2f}[v] || 0xd93a2b;
    const g = cupBase(0xfdfbf7, 0.6, 0.45, 1.4);
    const band = mesh(cyl(0.575, 0.51, 0.5, 40), col, 0.45); band.scale.setScalar(1.025); g.add(put(band, 0, 0.0, 0));
    g.add(put(mesh(cyl(0.66, 0.66, 0.1, 40), 0xffffff, 0.4), 0, 0.72, 0));
    g.add(put(mesh(cyl(0.2, 0.25, 0.08, 24), 0xffffff, 0.4), 0, 0.8, 0));
    g.add(put(straw(col, 1.2), 0.12, 1.15, 0));
    return g;
  }
  function makeDonut(v){
    const g = new T.Group(), R = rng(13);
    const glaze = {glazed: 0xf6deb0, chocolate: 0x5b321e, pink: 0xf28db2}[v] || 0xf6deb0;
    const d = new T.Group();
    d.add(mesh(new T.TorusGeometry(0.62, 0.3, 24, 48), 0xdca15f, 0.75));
    const icing = mesh(new T.TorusGeometry(0.62, 0.315, 24, 48), glaze, v === "glazed" ? 0.25 : 0.35);
    icing.scale.set(1, 1, 0.62); icing.position.z = 0.1; d.add(icing);
    if (v !== "glazed"){
      const cols = [0xffffff, 0xf6c344, 0x4fb3a5, 0xe0412f, 0x7fc4e8];
      for (let i = 0; i < 28; i++){
        const a = R() * Math.PI * 2, off = (R() - 0.5) * 0.36, r = 0.62 + off;
        const s = mesh(cyl(0.018, 0.018, 0.11, 6), cols[i % cols.length], 0.4);
        s.rotation.set(Math.PI / 2, 0, R() * 3); s.rotation.x += (R() - 0.5);
        d.add(put(s, Math.cos(a) * r, Math.sin(a) * r, 0.1 + 0.62 * Math.sqrt(Math.max(0, 0.1 - off * off)) + 0.06));
      }
    }
    d.rotation.x = -Math.PI / 2;
    g.add(d);
    return g;
  }
  function makeCookie(){
    const g = new T.Group(), R = rng(21);
    const geo = cyl(1, 1, 0.22, 40, 1);
    const p = geo.attributes.position;
    for (let k = 0; k < p.count; k++){ const x = p.getX(k), z = p.getZ(k), a = Math.atan2(z, x); const n = 1 + 0.04 * Math.sin(a * 7) + 0.03 * Math.sin(a * 13); p.setX(k, x * n); p.setZ(k, z * n); }
    geo.computeVertexNormals();
    g.add(mesh(geo, 0xd59a55, 0.85));
    for (let i = 0; i < 10; i++){ const a = R() * 6.28, r = R() * 0.8; const c = mesh(box(0.15, 0.08, 0.13), 0x4a2a17, 0.6); c.rotation.y = R() * 3; g.add(put(c, Math.cos(a) * r, 0.12, Math.sin(a) * r)); }
    return g;
  }
  function makeMuffin(){
    const g = new T.Group(), R = rng(8);
    g.add(mesh(cyl(0.68, 0.5, 0.62, 20), 0x9fc9e8, 0.7, {flatShading: true}));
    const top = mesh(lumpy(0.78, 0.08, 2, 2), 0xc98a4a, 0.9); top.scale.set(1, 0.62, 1); g.add(put(top, 0, 0.42, 0));
    for (let i = 0; i < 8; i++){ const a = R() * 6.28, polar = 0.3 + R() * 0.9; g.add(put(mesh(sph(0.09, 12, 8), 0x3a3f8f, 0.4), Math.sin(polar) * Math.cos(a) * 0.76, 0.42 + Math.cos(polar) * 0.76 * 0.62, Math.sin(polar) * Math.sin(a) * 0.76)); }
    return g;
  }
  function makeCake(v){
    const g = new T.Group();
    g.add(put(mesh(cyl(1.35, 1.3, 0.08, 48), 0xffffff, 0.4), 0, -0.34, 0));
    if (v === "pie"){
      const pie = mesh(lumpy(0.8, 0.06, 2, 4), 0xdda35d, 0.75); pie.scale.set(1.15, 0.38, 0.8); g.add(pie);
      for (let i = 0; i < 3; i++) g.add(put(mesh(box(0.42, 0.03, 0.05), 0x8a5a2a, 0.7), (i - 1) * 0.35, 0.3, 0));
      return g;
    }
    g.add(put(mesh(box(1.4, 0.55, 1.4), 0x5a3420, 0.85), 0, 0, 0));
    g.add(put(mesh(sph(0.45, 24, 16), 0xfaf3e3, 0.6), 0.05, 0.55, 0));
    const drip = mesh(new T.TorusGeometry(0.3, 0.05, 8, 24), 0x3d2214, 0.3); drip.rotation.x = Math.PI / 2; g.add(put(drip, 0.05, 0.72, 0));
    return g;
  }
  function makeSundae(v){
    const g = new T.Group(), R = rng(6);
    if (v === "tiramisu"){
      const cols = [0x5a3622, 0xf3e3c3, 0x5a3622, 0xf3e3c3];
      cols.forEach((c, i) => g.add(put(mesh(cyl(0.6 - i * 0.02, 0.62 - i * 0.02, 0.28, 32), c, 0.7), 0, -0.4 + i * 0.28, 0)));
      g.add(put(mesh(cyl(0.56, 0.56, 0.03, 32), 0x6b3f22, 0.9), 0, 0.15, 0));
      g.add(put(mesh(cyl(0.68, 0.66, 1.25, 32, 1, true), 0xffffff, 0.1, {transparent: true, opacity: 0.25, side: T.DoubleSide, depthWrite: false}), 0, -0.05, 0));
      return g;
    }
    g.add(mesh(cyl(0.75, 0.48, 0.75, 40), 0xffffff, 0.4));
    if (v === "berry"){
      const y = mesh(sph(0.72, 32, 16), 0xfdfaf2, 0.6); y.scale.y = 0.5; g.add(put(y, 0, 0.38, 0));
      for (let i = 0; i < 12; i++){ const a = R() * 6.28, r = R() * 0.5; g.add(put(mesh(sph(i % 2 ? 0.1 : 0.12, 12, 8), i % 2 ? 0x3a3f8f : 0xc8243a, 0.35), Math.cos(a) * r, 0.62 + R() * 0.05, Math.sin(a) * r)); }
      return g;
    }
    g.add(put(mesh(sph(0.5, 24, 16), 0xfaf1dc, 0.6), -0.15, 0.55, 0));
    g.add(put(mesh(sph(0.42, 24, 16), 0xfaf1dc, 0.6), 0.25, 0.65, 0.1));
    const sauce = mesh(new T.SphereGeometry(0.47, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2.4), 0x4a2614, 0.25); g.add(put(sauce, 0.25, 0.68, 0.1));
    g.add(put(mesh(sph(0.12, 16, 10), 0xc8102e, 0.25), 0.25, 1.15, 0.12));
    return g;
  }
  function makeSushi(v){
    const g = new T.Group();
    g.add(put(mesh(box(2.8, 0.15, 1.3), 0xc79a62, 0.8), 0, -0.3, 0));
    const fill = v === "shrimp" ? 0xe58a3c : 0xf27e4f;
    [-0.85, 0, 0.85].forEach((x, i) => {
      const r = new T.Group();
      r.add(mesh(cyl(0.42, 0.42, 0.45, 32), 0x1d2a22, 0.6));
      r.add(mesh(cyl(0.38, 0.38, 0.47, 32), 0xfbfaf3, 0.8));
      r.add(put(mesh(cyl(0.15, 0.15, 0.48, 16), fill, 0.4), -0.05, 0, 0));
      r.add(put(mesh(cyl(0.08, 0.08, 0.48, 12), 0x7cb342, 0.5), 0.13, 0, 0.05));
      if (i === 1){ const top = mesh(box(0.75, 0.08, 0.42), fill, 0.35); top.rotation.y = 0.3; r.add(put(top, 0, 0.28, 0)); }
      g.add(put(r, x, 0, 0));
    });
    return g;
  }
  function bowlShell(){
    const g = new T.Group();
    g.add(mesh(new T.SphereGeometry(1.1, 40, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), 0xfbf8f2, 0.45, {side: T.DoubleSide}));
    const rim = mesh(new T.TorusGeometry(1.1, 0.05, 8, 48), 0xfbf8f2, 0.45); rim.rotation.x = Math.PI / 2; g.add(rim);
    return g;
  }
  function makePasta(){
    const g = bowlShell(), R = rng(17);
    for (let i = 0; i < 16; i++){
      const t = mesh(new T.TorusGeometry(0.3 + R() * 0.25, 0.055, 8, 40, Math.PI * 1.6), 0xf3d68c, 0.55);
      t.rotation.set(R() * 3, R() * 3, R() * 3);
      g.add(put(t, (R() - 0.5) * 0.9, 0.05 + R() * 0.25, (R() - 0.5) * 0.9));
    }
    for (let i = 0; i < 5; i++){ const m = mesh(new T.SphereGeometry(0.14, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0x9a7b5c, 0.7); g.add(put(m, (R() - 0.5) * 0.8, 0.32, (R() - 0.5) * 0.8)); }
    for (let i = 0; i < 14; i++) g.add(put(mesh(box(0.05, 0.02, 0.05), 0x3f8f3a, 0.6), (R() - 0.5) * 0.9, 0.42, (R() - 0.5) * 0.9));
    return g;
  }
  function makeBowl(v){
    const g = bowlShell(), R = rng(29);
    if (v === "edamame"){
      for (let i = 0; i < 12; i++){ const p = capsule(0.09, 0.4, 0x7cc04f, 0.55); p.rotation.set(Math.PI / 2, R() * 3, R()); g.add(put(p, (R() - 0.5) * 1.1, 0.05 + R() * 0.15, (R() - 0.5) * 1.1)); }
      return g;
    }
    if (v === "slaw"){
      const cols = [0xf3f0e6, 0x8b3a7a, 0xf3f0e6, 0xef8a35];
      for (let i = 0; i < 46; i++){ const s = mesh(box(0.5, 0.03, 0.04), cols[i % 4], 0.6); s.rotation.set(R(), R() * 3, R()); g.add(put(s, (R() - 0.5) * 1.2, 0.02 + R() * 0.22, (R() - 0.5) * 1.2)); }
      return g;
    }
    for (let i = 0; i < 11; i++){ const l = mesh(sph(0.32, 16, 10), i % 2 ? 0x6cbf4a : 0x4fa83c, 0.6); l.scale.set(1, 0.3, 1); g.add(put(l, (R() - 0.5) * 1.1, 0.06 + R() * 0.08, (R() - 0.5) * 1.1)); }
    const av = new T.Group();
    const half = mesh(sph(0.32, 24, 16), 0xb9d66a, 0.5); half.scale.set(1, 0.45, 1.4); av.add(half);
    av.add(put(mesh(sph(0.11, 16, 10), 0x6b4423, 0.4), 0, 0.12, 0));
    g.add(put(av, 0.3, 0.25, -0.1));
    for (let i = 0; i < 4; i++) g.add(put(mesh(sph(0.13, 16, 10), 0xd9352a, 0.3), -0.35 + (i % 2) * 0.2, 0.26, 0.35 - i * 0.12));
    for (let i = 0; i < 18; i++) g.add(put(mesh(sph(0.035, 6, 4), 0xe9d9b0, 0.8), (R() - 0.5) * 0.8, 0.27, (R() - 0.5) * 0.8));
    return g;
  }
  function makeSub(v){
    const g = new T.Group();
    const bread = 0xe3b06a;
    const bottom = mesh(cyl(0.45, 0.45, 2.8, 24, 1, false, 0, Math.PI), bread, 0.7); bottom.rotation.z = -Math.PI / 2; g.add(bottom);
    const lettuce = new T.BoxGeometry(2.7, 0.07, 0.86, 30, 1, 4);
    const lp = lettuce.attributes.position; for (let k = 0; k < lp.count; k++) lp.setY(k, lp.getY(k) + Math.sin(lp.getX(k) * 8) * 0.03 * Math.abs(lp.getZ(k) * 2));
    lettuce.computeVertexNormals();
    g.add(put(mesh(lettuce, 0x6cc24a, 0.6), 0, 0.05, 0));
    const filling = v === "teriyaki" ? 0x8a4a1f : v === "veggie" ? 0x9cc76a : 0xd8746f;
    if (v === "teriyaki"){ for (let i = 0; i < 9; i++) g.add(put(mesh(lumpy(0.13, 0.3, 1, i), filling, 0.5), -1.1 + i * 0.28, 0.15, (i % 2 - 0.5) * 0.3)); }
    else g.add(put(mesh(box(2.6, 0.08, 0.8), filling, 0.6), 0, 0.12, 0));
    for (let i = 0; i < 5; i++) g.add(put(mesh(cyl(0.22, 0.22, 0.05, 20), v === "veggie" ? 0x7fb24f : 0xd9352a, 0.4), -1 + i * 0.5, 0.2, 0.15 * (i % 2 ? 1 : -1)));
    const top = mesh(cyl(0.45, 0.45, 2.8, 24, 1, false, 0, Math.PI), bread, 0.6); top.rotation.z = Math.PI / 2; g.add(put(top, 0, 0.27, 0));
    return g;
  }
  function onGround(key, size, x, z, ry = 0){
    const o = buildModel(key, null, size);
    o.wrap.position.set(x, -o.bottom, z); o.wrap.rotation.y = ry;
    return o.wrap;
  }
  function makeCombo(v){
    const g = new T.Group();
    if (v === "bucket"){ g.add(onGround("bucket", 2.1, -0.4, 0)); g.add(onGround("soda:cola", 1.5, 1.3, -0.3)); return g; }
    if (v === "pizza"){
      g.add(put(mesh(box(2.7, 0.25, 2.7), 0xc9a173, 0.8), 0, 0.125, 0));
      const p = onGround("pizza:pepperoni", 2.4, 0, 0); p.position.y += 0.25; g.add(p);
      g.add(onGround("soda:cola", 1.4, 1.7, -0.9));
      return g;
    }
    if (v === "coffee"){ g.add(onGround("coffee:hot", 1.7, -0.55, 0)); g.add(onGround("muffin", 1.2, 0.75, 0.35)); return g; }
    if (v === "donut"){
      g.add(put(mesh(box(2.4, 0.3, 1.7), 0xc9a173, 0.8), 0, 0.15, 0));
      ["glazed", "chocolate", "pink"].forEach((k, i) => { const d = onGround("donut:" + k, 0.95, -0.75 + i * 0.75, (i % 2 ? 0.25 : -0.25)); d.position.y += 0.3; d.rotation.x = 0.15; g.add(d); });
      return g;
    }
    g.add(onGround("burger:beef", 1.6, 0, 0.35));
    g.add(onGround("fries:plain", 1.35, -1.35, -0.45, 0.3));
    g.add(onGround("soda:cola", 1.45, 1.35, -0.55));
    return g;
  }

  const MODELS = {
    burger: makeBurger, fries: makeFries, rings: makeRings, pizza: makePizza, bread: makeBread, bucket: makeBucket,
    nuggets: makeNuggets, wings: makeWings, shake: makeShake, coffee: makeCoffee, iced: makeIced, soda: makeSoda,
    donut: makeDonut, cookie: makeCookie, muffin: makeMuffin, cake: makeCake, sundae: makeSundae, sushi: makeSushi,
    pasta: makePasta, bowl: makeBowl, sub: makeSub, combo: makeCombo
  };

  // Build a model, centre it and scale it to fit `fit` units
  function buildModel(key, sel, fit = 2.6){
    const [kind, v] = String(key).split(":");
    const out = (MODELS[kind] || MODELS.burger)(v, sel);
    const group = out.isObject3D ? out : out.group;
    const layers = out.isObject3D ? null : out.layers;
    const wrap = new T.Group(); wrap.add(group);
    const bb = new T.Box3().setFromObject(group), size = new T.Vector3(), c = new T.Vector3();
    bb.getSize(size); bb.getCenter(c);
    const s = fit / Math.max(size.x, size.y, size.z, 0.001);
    group.position.set(-c.x, -c.y, -c.z);
    wrap.scale.setScalar(s);
    return {wrap, layers, scale: s, bottom: -size.y * s / 2, radius: Math.max(size.x, size.z) * s / 2};
  }

  /* --- thumbnails --- */
  const THUMB = 384;
  function setupThumbs(){
    const c = document.createElement("canvas");
    thumbR = new T.WebGLRenderer({canvas: c, antialias: true, alpha: true, preserveDrawingBuffer: true});
    thumbR.setPixelRatio(1);
    thumbR.setSize(THUMB, THUMB, false);
    thumbR.setClearColor(0x000000, 0);
    thumbScene = new T.Scene();
    lights(thumbScene);
    thumbCam = new T.PerspectiveCamera(30, 1, 0.1, 50);
    thumbCam.position.set(0, 2.7, 6.3);
    thumbCam.lookAt(0, -0.1, 0);
    thumbShadow = shadowMesh();
    thumbScene.add(thumbShadow);
  }
  function renderThumb(key){
    const o = buildModel(key, null, 2.6);
    o.wrap.rotation.y = -0.55;
    thumbScene.add(o.wrap);
    thumbShadow.position.y = o.bottom + 0.01;
    thumbShadow.scale.setScalar(o.radius * 1.25);
    thumbR.render(thumbScene, thumbCam);
    const url = thumbR.domElement.toDataURL("image/png");
    thumbScene.remove(o.wrap);
    dispose(o.wrap);
    return url;
  }
  function applyThumb(key, url){
    $$(`img.thumb[data-model="${key}"]`).forEach(img => { if (!img.dataset.done){ img.src = url; img.dataset.done = "1"; img.classList.add("ready"); } });
  }
  function pump(){
    if (pumping || !queue.length) return;
    pumping = true;
    requestAnimationFrame(function step(){
      const t0 = performance.now();
      while (queue.length && performance.now() - t0 < 14){
        const key = queue.shift();
        if (cache.has(key)){ applyThumb(key, cache.get(key)); continue; }
        try { const url = renderThumb(key); cache.set(key, url); applyThumb(key, url); }
        catch (err){ console.warn("thumb failed", key, err); cache.set(key, ""); $$(`img.thumb[data-model="${key}"]`).forEach(fallbackImg); }
      }
      if (queue.length) requestAnimationFrame(step); else pumping = false;
    });
  }
  function fallbackImg(img){
    img.dataset.done = "1";
    const fb = img.dataset.fallback;
    if (fb){ img.src = fb; img.classList.add("ready", "photo"); } else img.classList.add("broken");
  }
  function hydrate(){
    $$("img.thumb[data-model]").forEach(img => {
      if (img.dataset.done) return;
      const key = img.dataset.model;
      if (failed){ fallbackImg(img); return; }
      if (!T) return;
      const url = cache.get(key);
      if (url){ img.src = url; img.dataset.done = "1"; img.classList.add("ready"); }
      else if (url === ""){ fallbackImg(img); }
      else if (!queue.includes(key)) queue.push(key);
    });
    pump();
  }

  /* --- interactive stages (home builder + item sheet) --- */
  function createStage(canvas, {spin = 0.35, cam = [0, 2.3, 6.8], fit = 2.6} = {}){
    const r = new T.WebGLRenderer({canvas, antialias: true, alpha: true});
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    r.setClearColor(0x000000, 0);
    const scene = new T.Scene(); lights(scene);
    const camera = new T.PerspectiveCamera(30, 1, 0.1, 60);
    camera.position.set(cam[0], cam[1], cam[2]); camera.lookAt(0, -0.1, 0);
    const shadow = shadowMesh(); scene.add(shadow);
    const pivot = new T.Group(); scene.add(pivot);
    const st = {obj: null, rot: -0.6, vel: 0, drag: false, lastX: 0, explode: 0, explodeT: 0, dropAt: -1, pendingDrop: false, bounce: 0, scrollRot: 0, visible: false, active: false, raf: 0, last: 0, fit};

    canvas.style.touchAction = "pan-y";
    canvas.addEventListener("pointerdown", e => { st.drag = true; st.lastX = e.clientX; canvas.classList.add("grab"); try{ canvas.setPointerCapture(e.pointerId); }catch{} kick(); });
    canvas.addEventListener("pointermove", e => { if (!st.drag) return; const dx = e.clientX - st.lastX; st.lastX = e.clientX; st.rot += dx * 0.012; st.vel = dx * 0.012; });
    const end = () => { st.drag = false; canvas.classList.remove("grab"); };
    canvas.addEventListener("pointerup", end);
    canvas.addEventListener("pointercancel", end);
    canvas.addEventListener("pointerenter", e => { if (e.pointerType === "mouse"){ st.explodeT = 1; kick(); } });
    canvas.addEventListener("pointerleave", () => { st.explodeT = 0; end(); kick(); });

    if ("IntersectionObserver" in window){
      new IntersectionObserver(([e]) => {
        st.visible = e.isIntersecting;
        if (st.visible && st.pendingDrop && !REDUCED){ st.dropAt = performance.now(); st.pendingDrop = false; }
        kick();
      }, {threshold: 0.25}).observe(canvas);
    } else st.visible = true;
    if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas);
    document.addEventListener("visibilitychange", kick);

    function resize(){
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      r.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = cam[2] / Math.min(1, Math.pow(camera.aspect, 0.8));
      camera.lookAt(0, -0.1, 0);
      camera.updateProjectionMatrix();
      kick();
    }
    function setModel(obj, opts = {}){
      if (st.obj){ pivot.remove(st.obj.wrap); dispose(st.obj.wrap); }
      st.obj = obj; pivot.add(obj.wrap);
      shadow.position.y = obj.bottom + 0.01;
      shadow.scale.setScalar(obj.radius * 1.3);
      if (opts.drop) st.pendingDrop = true;
      if (opts.bounce) st.bounce = 1;
      if (opts.drop && st.visible && !REDUCED){ st.dropAt = performance.now(); st.pendingDrop = false; }
      resize(); kick();
    }
    function kick(){
      if (st.raf || !st.active || !st.visible || document.hidden) return;
      st.last = performance.now();
      st.raf = requestAnimationFrame(frame);
    }
    function frame(now){
      st.raf = 0;
      const dt = Math.min(0.05, (now - st.last) / 1000 || 0.016); st.last = now;
      if (!st.drag){ st.vel *= Math.pow(0.04, dt); st.rot += st.vel + (REDUCED ? 0 : dt * spin); }
      pivot.rotation.y = st.rot + st.scrollRot;
      st.explode += (st.explodeT - st.explode) * Math.min(1, dt * 7);
      st.bounce *= Math.pow(0.015, dt);
      const b = Math.sin(now * 0.025) * st.bounce * 0.07;
      pivot.scale.set(1 + b, 1 - b, 1 + b);
      const L = st.obj?.layers;
      if (L){
        const s = st.obj.scale, n = L.length;
        L.forEach((m, i) => {
          let y = m.userData.baseY + (i - (n - 1) / 2) * st.explode * 0.3 / s;
          if (st.dropAt >= 0){
            const k = clamp((now - st.dropAt - i * 85) / 520, 0, 1);
            y += (1 - easeOutBack(k)) * 3.2 / s;
          }
          m.position.y = y;
        });
        if (st.dropAt >= 0 && now - st.dropAt > n * 85 + 600) st.dropAt = -1;
      }
      r.render(scene, camera);
      if (st.active && st.visible && !document.hidden) st.raf = requestAnimationFrame(frame);
    }
    return {
      st, setModel, resize, kick,
      start(){ st.active = true; kick(); },
      stop(){ st.active = false; if (st.raf){ cancelAnimationFrame(st.raf); st.raf = 0; } }
    };
  }

  function place(name){
    const slot = $(`[data-gl="${name}"]`);
    if (!slot) return null;
    if (canvases[name].parentElement !== slot) slot.appendChild(canvases[name]);
    slot.parentElement.classList.add("has-gl");
    return slot;
  }

  function mountBuilder(){
    if (!T) return;
    if (!place("builder")) return;
    try{
      if (!stages.builder) stages.builder = createStage(canvases.builder, {spin: 0.3, cam: [0, 2.2, 7.2], fit: 2.7});
      stages.builder.setModel(buildModel("burger:build", HB.sel, 2.7), {drop: true});
      stages.builder.start();
    } catch (err){ console.warn(err); canvases.builder.parentElement?.parentElement.classList.remove("has-gl"); }
  }
  function updateBuilder(sel){
    if (!T || !stages.builder) return;
    stages.builder.setModel(buildModel("burger:build", sel, 2.7), {bounce: true});
  }
  function mountItem(d, sel){
    lastItem = {d, sel};
    if (!T) return;
    if (!place("item")) return;
    try{
      if (!stages.item) stages.item = createStage(canvases.item, {spin: 0.45, cam: [0, 2.3, 6.6], fit: 2.6});
      stages.item.setModel(buildModel(dishInfo(d).model, sel, 2.6), {drop: d.builder});
      stages.item.start();
    } catch (err){ console.warn(err); }
  }
  function updateItem(d, sel){
    lastItem = {d, sel};
    if (!T || !stages.item) return;
    stages.item.setModel(buildModel(dishInfo(d).model, sel, 2.6), {bounce: true});
  }
  function stopItem(){ stages.item?.stop(); }

  function onScroll(){
    const s = stages.builder;
    if (!s || current.name !== "home") return;
    const rect = canvases.builder.getBoundingClientRect();
    const p = clamp(1 - (rect.top + rect.height / 2) / window.innerHeight, -0.5, 1.5);
    s.st.scrollRot = p * 1.6;
    s.kick();
  }

  /* --- delivery map --- */
  function createMap(canvas){
    const r = new T.WebGLRenderer({canvas, antialias: true, alpha: true});
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    r.setClearColor(0x000000, 0);
    const scene = new T.Scene(); lights(scene);
    const camera = new T.PerspectiveCamera(34, 1, 0.1, 100);
    const R = rng(42);

    const ground = mesh(new T.PlaneGeometry(22, 16), 0xf3efe3, 1); ground.rotation.x = -Math.PI / 2; scene.add(ground);
    const roadMat = mat(0xdcd5c3, 1);
    [-3, 0, 3].forEach(z => scene.add(put(new T.Mesh(box(22, 0.02, 0.8), roadMat), 0, 0.01, z)));
    [-6, -2, 2, 6].forEach(x => scene.add(put(new T.Mesh(box(0.8, 0.021, 16), roadMat), x, 0.011, 0)));
    const bCols = [0xffffff, 0xe8efe6, 0xf6e7c8, 0xe2ecf2, 0xf1e1da];
    const xs = [-8.2, -4, 0, 4, 8.2], zs = [-5.3, -1.5, 1.5, 5.3];
    xs.forEach((x, i) => zs.forEach((z, j) => {
      if ((i + j) % 5 === 2){
        scene.add(put(mesh(box(2.6, 0.06, 2.2), 0xc6e2b0, 1), x, 0.03, z));
        for (let t = 0; t < 3; t++) scene.add(put(mesh(sph(0.35, 12, 8), 0x7cbf6a, 0.8), x + (R() - 0.5) * 1.6, 0.4, z + (R() - 0.5) * 1.2));
        return;
      }
      for (let k = 0; k < 2; k++){
        const h = 0.4 + R() * 1.4;
        scene.add(put(mesh(box(1.1, h, 1.6), bCols[(i * 3 + j + k) % bCols.length], 0.9), x + (k ? 0.65 : -0.65), h / 2, z));
      }
    }));

    const pts = [[-7, -3], [-2, -3], [-2, 0], [2, 0], [2, 3], [7, 3]].map(([x, z]) => new T.Vector3(x, 0.06, z));
    const curve = new T.CatmullRomCurve3(pts, false, "catmullrom", 0.15);
    const SEG = 220, RAD = 8;
    const routeBg = new T.Mesh(new T.TubeGeometry(curve, SEG, 0.09, RAD, false), mat(0xc9c1ab, 0.8));
    const routeFg = new T.Mesh(new T.TubeGeometry(curve, SEG, 0.12, RAD, false), mat(0x0e4b3a, 0.5));
    scene.add(routeBg, routeFg);

    function pin(color){
      const g = new T.Group();
      g.add(put(mesh(cyl(0.06, 0.06, 0.9, 10), color, 0.5), 0, 0.45, 0));
      g.add(put(mesh(sph(0.38, 24, 16), color, 0.4), 0, 1.1, 0));
      g.add(put(mesh(sph(0.16, 16, 10), 0xffffff, 0.4), 0, 1.1, 0.3));
      return g;
    }
    const store = pin(0x0e4b3a); store.position.copy(pts[0]); scene.add(store);
    const home = pin(0xf2b53a); home.position.copy(pts[pts.length - 1]); scene.add(home);
    const pulse = mesh(new T.TorusGeometry(0.6, 0.05, 8, 40), 0xf2b53a, 0.5, {transparent: true, opacity: 0.8});
    pulse.rotation.x = Math.PI / 2; pulse.position.copy(pts[pts.length - 1]); scene.add(pulse);

    const scooter = new T.Group();
    scooter.add(put(mesh(box(0.7, 0.22, 0.28), 0xf2b53a, 0.5), 0, 0.32, 0));
    scooter.add(put(mesh(box(0.42, 0.42, 0.42), 0x0e4b3a, 0.6), -0.22, 0.65, 0));
    scooter.add(put(mesh(sph(0.15, 16, 10), 0x0e4b3a, 0.5), 0.12, 0.72, 0));
    [-0.28, 0.28].forEach(x => { const w = mesh(cyl(0.15, 0.15, 0.1, 18), 0x2a2a2a, 0.8); w.rotation.x = Math.PI / 2; scooter.add(put(w, x, 0.15, 0)); });
    const holder = new T.Group(); holder.add(scooter); scene.add(holder);

    const st = {p: 0, target: 0, pickup: false, active: false, visible: true, raf: 0, last: 0, t: 0};
    if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => { st.visible = e.isIntersecting; kick(); }).observe(canvas);
    if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas);

    function resize(){
      const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
      r.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); kick();
    }
    function kick(){ if (st.raf || !st.active || !st.visible || document.hidden) return; st.last = performance.now(); st.raf = requestAnimationFrame(frame); }
    function frame(now){
      st.raf = 0;
      const dt = Math.min(0.05, (now - st.last) / 1000 || 0.016); st.last = now; st.t += dt;
      st.p += (st.target - st.p) * Math.min(1, dt * 2.5);
      const u = clamp(st.p, 0.0001, 0.9999);
      const pos = curve.getPointAt(u), tan = curve.getTangentAt(u);
      holder.position.copy(pos);
      holder.rotation.y = Math.atan2(-tan.z, tan.x);
      scooter.position.y = REDUCED ? 0 : Math.abs(Math.sin(st.t * 9)) * 0.04;
      routeFg.geometry.setDrawRange(0, Math.floor(SEG * st.p) * RAD * 6);
      const k = (st.t * 0.8) % 1;
      pulse.scale.setScalar(1 + k * 1.4); pulse.material.opacity = 0.8 * (1 - k);
      const focus = st.pickup ? pts[0] : new T.Vector3().copy(pos).multiplyScalar(0.35);
      const sway = REDUCED ? 0 : Math.sin(st.t * 0.25) * 1.2;
      camera.position.set(focus.x + sway, st.pickup ? 7 : 11, focus.z + (st.pickup ? 7 : 10));
      camera.lookAt(focus.x, 0, focus.z);
      r.render(scene, camera);
      if (st.active && st.visible && !document.hidden) st.raf = requestAnimationFrame(frame);
    }
    document.addEventListener("visibilitychange", kick);
    return {
      setPickup(v){ st.pickup = v; holder.visible = !v; routeBg.visible = !v; routeFg.visible = !v; pulse.position.copy(v ? pts[0] : pts[pts.length - 1]); home.visible = !v; },
      setProgress(p){ st.target = p; kick(); },
      jump(p){ st.p = p; st.target = p; },
      start(){ st.active = true; resize(); kick(); },
      stop(){ st.active = false; }
    };
  }
  function mountMap(pickup){
    lastMapPickup = pickup;
    if (!T) return;
    if (!place("map")) return;
    try{
      if (!mapCtl) mapCtl = createMap(canvases.map);
      mapCtl.setPickup(pickup);
      mapCtl.jump(mapProgress.p);
      mapCtl.start();
    } catch (err){ console.warn(err); canvases.map.parentElement?.parentElement.classList.remove("has-gl"); }
  }
  function setMapProgress(p, status){ mapProgress = {p, status}; mapCtl?.setProgress(p); }

  /* --- page transition: a sauce-like wipe drawn with a shader --- */
  function createWipe(){
    const canvas = $("#wipe-gl");
    const r = new T.WebGLRenderer({canvas, alpha: true, antialias: false});
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    const scene = new T.Scene(), cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const uniforms = {uCover: {value: 0}, uReveal: {value: 0}, uTime: {value: 0}, uA: {value: new T.Color(0x0e4b3a)}, uB: {value: new T.Color(0xf2b53a)}};
    const material = new T.ShaderMaterial({
      uniforms, transparent: true, depthTest: false, depthWrite: false,
      vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
      fragmentShader: `
        uniform float uCover; uniform float uReveal; uniform float uTime; uniform vec3 uA; uniform vec3 uB; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y); }
        void main(){
          float wave = n(vec2(vUv.x * 5.0, uTime * 0.9)) * 0.14 + sin(vUv.x * 14.0 + uTime * 5.0) * 0.015;
          float top = mix(-0.25, 1.3, uCover) + wave;
          float bottom = mix(-0.25, 1.3, uReveal) + wave * 0.6;
          float y = vUv.y;
          if (y > top || y < bottom) discard;
          vec3 col = (top - y < 0.035 || y - bottom < 0.03) ? uB : uA;
          gl_FragColor = vec4(col, 1.0);
        }`
    });
    scene.add(new T.Mesh(new T.PlaneGeometry(2, 2), material));
    let busy = false;
    function run(swap){
      if (busy){ swap(); return; }
      busy = true;
      r.setSize(window.innerWidth, window.innerHeight, false);
      canvas.classList.add("on");
      const t0 = performance.now(), COVER = 300, REVEAL = 380;
      let swapped = false;
      const step = now => {
        const t = now - t0;
        uniforms.uTime.value = t / 1000;
        if (t < COVER){ const k = t / COVER; uniforms.uCover.value = k * k * k; uniforms.uReveal.value = 0; }
        else {
          if (!swapped){ swapped = true; uniforms.uCover.value = 1; try { swap(); } catch (e){ console.error(e); } }
          const k = clamp((t - COVER) / REVEAL, 0, 1);
          uniforms.uReveal.value = 1 - Math.pow(1 - k, 3);
        }
        r.render(scene, cam);
        if (t < COVER + REVEAL) requestAnimationFrame(step);
        else { canvas.classList.remove("on"); busy = false; }
      };
      requestAnimationFrame(step);
    }
    return {run};
  }
  function wipe(swap){
    if (REDUCED || !T){ swap(); $("#app").classList.remove("fade"); void $("#app").offsetWidth; $("#app").classList.add("fade"); return; }
    try { if (!wipeCtl) wipeCtl = createWipe(); wipeCtl.run(swap); }
    catch (err){ console.warn(err); swap(); }
  }

  return {
    init, remount, hydrate,
    thumbIfReady: key => cache.get(key) || null,
    mountBuilder, updateBuilder, mountItem, updateItem, stopItem,
    mountMap, setMapProgress, onScroll, wipe,
    get ready(){ return !!T; }, get failed(){ return failed; }
  };
})();

/* ---------- 12. Boot ---------- */
updateAddressLabel();
route();
F3D.init().then(ok => {
  document.body.classList.add(ok ? "gl" : "no-gl");
  F3D.remount();
});
