# ============================================================
# seed.py  (Retaj)
# The starter data: every restaurant, dish, option and promo code
# from the website (js/data.js and js/config.js), with the same ids.
# db.py calls seed_database() the first time the server starts.
# ============================================================

# ---------- restaurants ----------
# (id, name, cuisine, description, delivery fee, minimum order, minutes, offer type, offer value, offer label)
RESTAURANTS = [
    ('r1', 'The Reef Shack', 'Burgers · Seaside grill',
     'Stacked burgers, golden fries and thick shakes.',
     1.99, 8, 35, None, 0, None),
    ('r2', 'Pasta Bella', 'Italian · Pasta',
     'Comforting pasta, baked classics and Italian desserts.',
     0, 12, 20, 'freedel', 0, 'Free delivery'),
    ('r3', 'Sushi House', 'Japanese · Sushi',
     'Fresh sushi rolls, rice bowls and Japanese favorites.',
     1.99, 10, 25, None, 0, None),
    ('r4', 'Green Bowl', 'Healthy · Salads',
     'Colorful bowls, fresh salads and feel-good drinks.',
     0.99, 12, 20, 'freedel', 0, 'Free delivery'),
    ('r5', "McDonald's", 'Burgers · Fast food',
     'Classic burgers, crispy fries and familiar favorites.',
     2.49, 12, 25, None, 0, None),
    ('r6', 'KFC', 'Fried chicken · Comfort food',
     'Crunchy chicken, tenders, wraps and shareable sides.',
     0.99, 5, 40, None, 0, None),
    ('r7', "Domino's Pizza", 'Pizza · Italian-American',
     'Cheesy pizzas, oven-baked sides and sweet bites.',
     1.99, 5, 15, 'pct', 20, '20% off'),
    ('r8', 'Starbucks', 'Coffee · Bakery',
     'Coffeehouse drinks, iced refreshers and bakery treats.',
     2.49, 10, 20, 'freedel', 0, 'Free delivery'),
    ('r9', 'Pizza Hut', 'Pizza · Family favorites',
     'Pan pizzas, pasta, wings and sides for sharing.',
     1.49, 10, 25, None, 0, None),
    ('r10', 'Burger King', 'Flame-grilled burgers',
     'Flame-grilled classics, onion rings and cool drinks.',
     2.49, 5, 35, None, 0, None),
    ('r11', 'Subway', 'Sandwiches · Fresh',
     'Build-your-own subs, salads and freshly baked cookies.',
     0.99, 8, 30, 'pct', 10, '10% off'),
    ('r12', "Dunkin'", 'Coffee · Donuts',
     'Iced coffee, espresso drinks, donuts and breakfast bites.',
     2.49, 8, 25, None, 0, None),
]

# ---------- dishes ----------
# (id, restaurant id, name, category, price, description, calories, vegetarian 1/0)
DISHES = [
    ('d1', 'r1', 'The Reef Stack', 'Main Dishes', 12.5, 'Our signature: two grilled patties, melted cheddar, crisp lettuce, pickles and tangy reef sauce.', 850, 0),
    ('d2', 'r1', 'Smoky Business', 'Main Dishes', 14.5, 'Flame-grilled beef, smoked cheddar, crispy onions and smoky BBQ sauce.', 700, 0),
    ('d3', 'r1', 'The Crispy Chick', 'Main Dishes', 13, 'Crispy chicken, tangy slaw, dill pickles and spicy honey mayo.', 640, 0),
    ('d4', 'r1', 'Tide Pool Fries', 'Appetizers', 4.5, 'Golden skin-on fries with reef sauce for dipping.', 430, 1),
    ('d5', 'r1', 'Coral Strawberry Shake', 'Drinks', 6.5, 'Strawberry, vanilla ice cream and fresh milk.', 530, 1),
    ('d6', 'r1', 'The Sweet Finish', 'Desserts', 7, 'Warm chocolate brownie with vanilla ice cream.', 520, 1),
    ('d7', 'r2', 'Truffle Alfredo', 'Main Dishes', 15, 'Creamy parmesan sauce, mushrooms and a hint of truffle.', 770, 1),
    ('d8', 'r2', 'Classic Margherita', 'Main Dishes', 11, 'Tomato, mozzarella, basil and olive oil.', 1130, 1),
    ('d9', 'r2', 'Tiramisu Cup', 'Desserts', 6, 'Coffee-soaked layers with mascarpone cream.', 330, 1),
    ('d10', 'r3', 'Salmon Roll', 'Main Dishes', 13, 'Salmon, avocado and cucumber with sesame.', 320, 0),
    ('d11', 'r3', 'Crispy Shrimp Roll', 'Main Dishes', 14, 'Crunchy shrimp roll with creamy house sauce.', 380, 0),
    ('d12', 'r3', 'Edamame', 'Appetizers', 5, 'Steamed edamame with sea salt.', 430, 1),
    ('d13', 'r4', 'Avocado Power Bowl', 'Main Dishes', 12, 'Avocado, quinoa, greens and roasted vegetables.', 490, 1),
    ('d14', 'r4', 'Berry Yogurt Cup', 'Desserts', 6, 'Greek yogurt, berries, granola and honey.', 340, 1),
    ('d15', 'r4', 'Fresh Citrus Juice', 'Drinks', 4.5, 'Fresh orange and citrus juice.', 100, 1),
    ('extra1', 'r5', 'Big Mac Style Burger', 'Main Dishes', 11.5, 'Two beef patties, cheese, lettuce, pickles and tangy sauce.', 900, 0),
    ('extra2', 'r5', 'Chicken Burger', 'Main Dishes', 9.5, 'Crispy chicken fillet with lettuce and creamy sauce.', 610, 0),
    ('extra3', 'r5', 'Chicken Nuggets', 'Appetizers', 6, 'Golden bite-size chicken pieces with dipping sauce.', 450, 0),
    ('extra4', 'r5', 'Apple Pie', 'Desserts', 3.5, 'Warm apple filling wrapped in crisp pastry.', 440, 1),
    ('extra5', 'r5', 'Vanilla Milkshake', 'Drinks', 5, 'Chilled vanilla shake topped with a creamy finish.', 570, 1),
    ('extra6', 'r6', 'Original Chicken Bucket', 'Main Dishes', 18, 'A shareable mix of crispy chicken pieces.', 1520, 0),
    ('extra7', 'r6', 'Hot Wings', 'Appetizers', 8, 'Crispy wings tossed in a gently spicy glaze.', 550, 0),
    ('extra8', 'r6', 'Popcorn Chicken', 'Appetizers', 7, 'Bite-size crispy chicken with a peppery crunch.', 400, 0),
    ('extra9', 'r6', 'Coleslaw', 'Appetizers', 3, 'Creamy cabbage slaw with a fresh crunch.', 470, 1),
    ('extra10', 'r6', 'Chocolate Sundae', 'Desserts', 4, 'Soft-serve dessert with chocolate sauce.', 150, 1),
    ('extra11', 'r6', 'Iced Lemon Drink', 'Drinks', 3, 'Cold citrus drink served over ice.', 210, 1),
    ('extra12', 'r7', 'Pepperoni Pizza', 'Main Dishes', 14, 'Mozzarella, tomato sauce and pepperoni.', 1070, 0),
    ('extra13', 'r7', 'Four Cheese Pizza', 'Main Dishes', 15, 'A rich blend of four cheeses on a crisp base.', 1130, 1),
    ('extra14', 'r7', 'Garlic Bread', 'Appetizers', 5, 'Toasted bread with garlic butter and herbs.', 320, 1),
    ('extra15', 'r7', 'Chicken Wings', 'Appetizers', 8, 'Oven-baked wings with a smoky glaze.', 560, 0),
    ('extra16', 'r7', 'Choco Lava Cake', 'Desserts', 5, 'Warm chocolate cake with a soft center.', 450, 1),
    ('extra17', 'r7', 'Pepsi', 'Drinks', 2.5, 'Chilled cola served cold.', 200, 1),
    ('extra18', 'r8', 'Iced Caramel Latte', 'Drinks', 6.5, 'Espresso, milk and caramel over ice.', 190, 1),
    ('extra19', 'r8', 'Iced Matcha Latte', 'Drinks', 7, 'Smooth matcha with milk and ice.', 250, 1),
    ('extra20', 'r8', 'Cappuccino', 'Drinks', 5.5, 'Espresso topped with steamed milk foam.', 180, 1),
    ('extra21', 'r8', 'Blueberry Muffin', 'Desserts', 4, 'Soft muffin filled with blueberries.', 400, 1),
    ('extra22', 'r8', 'Chocolate Cookie', 'Desserts', 3, 'Freshly baked cookie with chocolate chunks.', 200, 1),
    ('extra23', 'r9', 'Classic Pan Pizza', 'Main Dishes', 15, 'Thick golden crust with tomato and mozzarella.', 1060, 1),
    ('extra24', 'r9', 'BBQ Chicken Pizza', 'Main Dishes', 16, 'Chicken, barbecue sauce, onion and cheese.', 1120, 0),
    ('extra25', 'r9', 'Cheesy Bites', 'Appetizers', 6, 'Warm dough bites with melted cheese.', 320, 1),
    ('extra26', 'r9', 'Cinnamon Sticks', 'Desserts', 5, 'Baked dough sticks dusted with cinnamon sugar.', 370, 1),
    ('extra27', 'r9', 'Iced Tea', 'Drinks', 3, 'Refreshing chilled tea with lemon.', 130, 1),
    ('extra28', 'r10', 'Whopper Style Burger', 'Main Dishes', 12, 'Flame-grilled beef, tomato, lettuce and onion.', 670, 0),
    ('extra29', 'r10', 'Crispy Chicken Sandwich', 'Main Dishes', 10, 'Crispy chicken with lettuce and mayo.', 610, 0),
    ('extra30', 'r10', 'Onion Rings', 'Appetizers', 4, 'Golden battered onion rings.', 460, 1),
    ('extra31', 'r10', 'Loaded Fries', 'Appetizers', 6, 'Fries topped with cheese sauce and herbs.', 370, 1),
    ('extra32', 'r10', 'Chocolate Shake', 'Drinks', 5.5, 'Chocolate milkshake with a creamy texture.', 590, 1),
    ('extra33', 'r11', 'Italian B.M.T. Style Sub', 'Main Dishes', 10, 'Layered deli-style sandwich with fresh vegetables.', 470, 0),
    ('extra34', 'r11', 'Chicken Teriyaki Sub', 'Main Dishes', 11, 'Chicken with sweet teriyaki-style sauce and greens.', 530, 0),
    ('extra35', 'r11', 'Veggie Delite', 'Main Dishes', 8, 'Crunchy vegetables and your choice of dressing.', 470, 1),
    ('extra36', 'r11', 'Chocolate Chip Cookie', 'Desserts', 2.5, 'Soft cookie with chocolate chips.', 210, 1),
    ('extra37', 'r11', 'Lemonade', 'Drinks', 3, 'Fresh-tasting lemon drink served chilled.', 150, 1),
    ('extra38', 'r12', 'Iced Original Coffee', 'Drinks', 5, 'Chilled coffee served over ice.', 240, 1),
    ('extra39', 'r12', 'Caramel Latte', 'Drinks', 6, 'Espresso and steamed milk with caramel.', 130, 1),
    ('extra40', 'r12', 'Glazed Donut', 'Desserts', 2.5, 'Classic soft donut with a sweet glaze.', 240, 1),
    ('extra41', 'r12', 'Chocolate Donut', 'Desserts', 3, 'Chocolate-coated donut with a soft center.', 200, 1),
    ('extra42', 'r12', 'Hash Browns', 'Appetizers', 3, 'Crispy golden potato bites.', 360, 1),
    ('build', 'r1', 'Build your own Reef Stack', 'Main Dishes', 7.5, 'Choose your bun, patty, cheese, toppings and sauce. Stacked to order.', 620, 0),
    ('deal1', 'r1', 'Reef Stack combo for two', 'Deals', 29.9, '2 Reef Stacks, 2 Tide Pool Fries and 2 drinks.', 1350, 0),
    ('deal2', 'r5', 'Family burger box', 'Deals', 34, '4 burgers, 2 large fries, 10 nuggets and 4 drinks.', 1420, 0),
    ('deal3', 'r6', 'Bucket night', 'Deals', 22, 'Original bucket, 2 sides and a 1.5L drink.', 1360, 0),
    ('deal4', 'r7', 'Two medium pizzas', 'Deals', 21, 'Any two medium pizzas with garlic bread.', 1420, 0),
    ('deal5', 'r9', 'Pan pizza feast', 'Deals', 26, 'Large pan pizza, cheesy bites and 2 drinks.', 1360, 0),
    ('deal6', 'r8', 'Coffee & muffin', 'Deals', 8, 'Any regular latte with a blueberry muffin.', 1420, 0),
    ('deal7', 'r12', 'Half dozen donuts', 'Deals', 11, '6 glazed and chocolate donuts.', 1360, 0),
    ('deal8', 'r10', 'Flame-grilled duo', 'Deals', 19.5, '2 flame-grilled burgers, onion rings and 2 shakes.', 1420, 0),
]

# ---------- option groups ----------
# (unique key, code the website sends, title, "one" or "many", most choices allowed)
OPTION_GROUPS = [
    ('meal', 'meal', 'Make it a meal', 'one', None),
    ('mealDrink', 'drink', 'Meal drink', 'one', None),
    ('burgerExtras', 'extras', 'Extras', 'many', 4),
    ('remove', 'remove', 'Remove', 'many', None),
    ('sideSize', 'size', 'Size', 'one', None),
    ('dips', 'dips', 'Dipping sauces', 'many', 2),
    ('drinkSize', 'size', 'Size', 'one', None),
    ('dessertAdd', 'add', 'Extras', 'many', None),
    ('protein', 'protein', 'Add protein', 'one', None),
    ('pizzaSize', 'size', 'Size', 'one', None),
    ('crust', 'crust', 'Crust', 'one', None),
    ('sushiPieces', 'pieces', 'Pieces', 'one', None),
    ('sushiAdd', 'add', 'On the side', 'many', None),
    ('ice', 'ice', 'Ice', 'one', None),
    ('milk', 'milk', 'Milk', 'one', None),
    ('coffeeAdd', 'add', 'Add-ons', 'many', None),
    ('subExtras', 'extras', 'Extras', 'many', None),
    ('bun', 'bun', 'Bun', 'one', None),
    ('patty', 'patty', 'Patty', 'one', None),
    ('patties', 'patties', 'How many', 'one', None),
    ('cheese', 'cheese', 'Cheese', 'one', None),
    ('toppings', 'toppings', 'Toppings', 'many', None),
    ('sauce', 'sauce', 'Sauce', 'one', None),
    ('comboDrinks', 'drinks', 'Drinks', 'one', None),
]

# ---------- the choices in each group ----------
# group key: [(option id, label, extra price, ticked by default 1/0), ...]
OPTIONS = {
    'meal': [('none', 'Just the item', 0, 0), ('meal', 'Meal · fries & drink', 3.5, 0), ('large', 'Large meal · large fries & drink', 4.75, 0)],
    'mealDrink': [('cola', 'Cola', 0, 0), ('orange', 'Orange juice', 0, 0), ('lemonade', 'Lemonade', 0, 0), ('water', 'Water', 0, 0)],
    'burgerExtras': [('cheese', 'Extra cheese', 1, 0), ('patty', 'Extra patty', 3, 0), ('jalapeno', 'Jalapeños', 0.5, 0), ('bacon', 'Beef bacon', 1.5, 0), ('egg', 'Fried egg', 1, 0)],
    'remove': [('onion', 'No onion', 0, 0), ('pickles', 'No pickles', 0, 0), ('tomato', 'No tomato', 0, 0), ('sauce', 'No sauce', 0, 0)],
    'sideSize': [('regular', 'Regular', 0, 0), ('large', 'Large', 1.5, 0)],
    'dips': [('ketchup', 'Ketchup', 0, 0), ('garlic', 'Garlic mayo', 0, 0), ('bbq', 'BBQ', 0, 0), ('chili', 'Sweet chili', 0, 0), ('ranch', 'Ranch', 0, 0)],
    'drinkSize': [('regular', 'Regular', 0, 0), ('large', 'Large', 1, 0)],
    'dessertAdd': [('scoop', 'Extra scoop', 1.5, 0), ('choc', 'Chocolate sauce', 0.5, 0), ('nuts', 'Crushed nuts', 0.75, 0)],
    'protein': [('none', 'No thanks', 0, 0), ('chicken', 'Grilled chicken', 3, 0), ('salmon', 'Salmon', 4, 0), ('tofu', 'Tofu', 2, 0)],
    'pizzaSize': [('medium', 'Medium · 8 slices', 0, 0), ('large', 'Large · 10 slices', 4, 0), ('family', 'Family · 12 slices', 7, 0)],
    'crust': [('classic', 'Classic', 0, 0), ('thin', 'Thin & crispy', 0, 0), ('stuffed', 'Cheese-stuffed', 2, 0)],
    'sushiPieces': [('6', '6 pieces', 0, 0), ('12', '12 pieces', 6, 0)],
    'sushiAdd': [('wasabi', 'Extra wasabi', 0, 0), ('ginger', 'Pickled ginger', 0, 0), ('soy', 'Low-sodium soy', 0, 0)],
    'ice': [('regular', 'Regular ice', 0, 0), ('light', 'Light ice', 0, 0), ('none', 'No ice', 0, 0)],
    'milk': [('whole', 'Whole', 0, 0), ('skimmed', 'Skimmed', 0, 0), ('oat', 'Oat', 0.6, 0), ('almond', 'Almond', 0.6, 0)],
    'coffeeAdd': [('shot', 'Extra shot', 0.8, 0), ('vanilla', 'Vanilla syrup', 0.5, 0), ('caramel', 'Caramel drizzle', 0.5, 0)],
    'subExtras': [('cheese', 'Extra cheese', 1, 0), ('meat', 'Double meat', 3, 0), ('avocado', 'Avocado', 1.5, 0)],
    'bun': [('brioche', 'Brioche', 0, 0), ('sesame', 'Sesame', 0, 0), ('potato', 'Sea-salt potato', 0, 0)],
    'patty': [('beef', 'Beef', 0, 0), ('chicken', 'Crispy chicken', 0, 0)],
    'patties': [('1', 'Single', 0, 0), ('2', 'Double', 3, 0), ('3', 'Triple', 5.5, 0)],
    'cheese': [('1', 'Cheddar', 0, 1), ('0', 'No cheese', 0, 0), ('2', 'Double cheddar', 0.8, 0)],
    'toppings': [('lettuce', 'Crisp lettuce', 0, 1), ('tomato', 'Tomato', 0, 1), ('onion', 'Red onion', 0, 0), ('pickles', 'Pickles', 0, 1), ('jalapeno', 'Jalapeños', 0.5, 0), ('bacon', 'Beef bacon', 1.5, 0)],
    'sauce': [('house', 'Reef sauce', 0, 0), ('bbq', 'Smoky BBQ', 0, 0), ('garlic', 'Garlic mayo', 0, 0), ('spicy', 'Spicy mayo', 0, 0), ('none', 'No sauce', 0, 0)],
    'comboDrinks': [('cola', 'Cola', 0, 0), ('lemonade', 'Lemonade', 0, 0), ('tea', 'Iced tea', 0, 0)],
}

# ---------- which groups each dish shows, in order ----------
DISH_GROUPS = {
    'd1': ['meal', 'mealDrink', 'burgerExtras', 'remove'],
    'd2': ['meal', 'mealDrink', 'burgerExtras', 'remove'],
    'd3': ['meal', 'mealDrink', 'burgerExtras', 'remove'],
    'd4': ['sideSize', 'dips'],
    'd5': ['drinkSize'],
    'd6': ['dessertAdd'],
    'd7': ['protein'],
    'd8': ['pizzaSize', 'crust'],
    'd9': ['dessertAdd'],
    'd10': ['sushiPieces', 'sushiAdd'],
    'd11': ['sushiPieces', 'sushiAdd'],
    'd13': ['protein'],
    'd14': ['dessertAdd'],
    'd15': ['drinkSize', 'ice'],
    'extra1': ['meal', 'mealDrink', 'burgerExtras', 'remove'],
    'extra2': ['meal', 'mealDrink', 'burgerExtras', 'remove'],
    'extra3': ['dips'],
    'extra4': ['dessertAdd'],
    'extra5': ['drinkSize'],
    'extra6': ['dips'],
    'extra7': ['dips'],
    'extra8': ['dips'],
    'extra10': ['drinkSize', 'ice'],
    'extra11': ['drinkSize', 'ice'],
    'extra12': ['pizzaSize', 'crust'],
    'extra13': ['pizzaSize', 'crust'],
    'extra14': ['dips'],
    'extra15': ['dips'],
    'extra16': ['dessertAdd'],
    'extra17': ['drinkSize', 'ice'],
    'extra18': ['drinkSize', 'milk', 'ice', 'coffeeAdd'],
    'extra19': ['drinkSize', 'milk', 'ice', 'coffeeAdd'],
    'extra20': ['drinkSize', 'milk', 'coffeeAdd'],
    'extra22': ['drinkSize', 'ice'],
    'extra23': ['pizzaSize', 'crust'],
    'extra24': ['pizzaSize', 'crust'],
    'extra25': ['dips'],
    'extra26': ['dips'],
    'extra27': ['drinkSize', 'ice'],
    'extra28': ['meal', 'mealDrink', 'burgerExtras', 'remove'],
    'extra29': ['meal', 'mealDrink', 'burgerExtras', 'remove'],
    'extra30': ['sideSize', 'dips'],
    'extra31': ['sideSize', 'dips'],
    'extra32': ['drinkSize'],
    'extra33': ['meal', 'mealDrink', 'subExtras', 'remove'],
    'extra34': ['meal', 'mealDrink', 'subExtras', 'remove'],
    'extra35': ['meal', 'mealDrink', 'subExtras', 'remove'],
    'extra36': ['drinkSize', 'ice'],
    'extra37': ['drinkSize', 'ice'],
    'extra38': ['drinkSize', 'milk', 'ice', 'coffeeAdd'],
    'extra39': ['drinkSize', 'milk', 'coffeeAdd'],
    'extra41': ['drinkSize', 'ice'],
    'extra42': ['sideSize', 'dips'],
    'build': ['bun', 'patty', 'patties', 'cheese', 'toppings', 'sauce'],
    'deal1': ['comboDrinks'],
    'deal2': ['comboDrinks'],
    'deal3': ['comboDrinks'],
    'deal4': ['comboDrinks'],
    'deal5': ['comboDrinks'],
    'deal6': ['comboDrinks'],
    'deal7': ['comboDrinks'],
    'deal8': ['comboDrinks'],
}

# ---------- promo codes ----------
# (code, label, minimum order, percent off, biggest percent discount, money off, free delivery 1/0)
PROMO_CODES = [
    ("AKELNY20", "20% off, up to $8", 15, 20, 8, 0, 0),
    ("WELCOME5", "$5 off orders over $20", 20, 0, None, 5, 0),
    ("FREEDEL", "Free delivery", 0, 0, None, 0, 1),
]


def seed_database(conn):
    """Put all the lists above into the database (conn = an open sqlite3 connection)."""
    conn.executemany(                                         # executemany = run the same INSERT once per row
        "INSERT INTO restaurants (id, name, cuisine, description, delivery_fee, min_order, eta_minutes, offer_type, offer_value, offer_label) "
        "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", RESTAURANTS)   # each ? is filled from one tuple, in order

    conn.executemany(
        "INSERT INTO dishes (id, restaurant_id, name, category, price, description, calories, vegetarian) "
        "VALUES (?, ?, ?, ?, ?, ?, ?, ?)", DISHES)

    conn.executemany(
        "INSERT INTO option_groups (id, code, title, type, max_choices) VALUES (?, ?, ?, ?, ?)", OPTION_GROUPS)

    for group_id in OPTIONS:                                  # every group...
        position = 0
        for option in OPTIONS[group_id]:                      # ...and every choice inside it
            option_id, label, price, is_default = option      # unpack the tuple into 4 names
            conn.execute(
                "INSERT INTO options (group_id, option_id, label, price, is_default, sort) VALUES (?, ?, ?, ?, ?, ?)",
                (group_id, option_id, label, price, is_default, position))
            position = position + 1                           # next choice shows below this one

    for dish_id in DISH_GROUPS:                               # link each dish to its groups
        position = 0
        for group_id in DISH_GROUPS[dish_id]:
            conn.execute("INSERT INTO dish_option_groups (dish_id, group_id, sort) VALUES (?, ?, ?)",
                         (dish_id, group_id, position))
            position = position + 1

    conn.executemany(
        "INSERT INTO promo_codes (code, label, min_order, percent_off, max_discount, amount_off, free_delivery) "
        "VALUES (?, ?, ?, ?, ?, ?, ?)", PROMO_CODES)
