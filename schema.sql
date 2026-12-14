CREATE TABLE IF NOT EXISTS restaurants (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    cuisine TEXT,
    is_open INTEGER DEFAULT 1,
    delivery_fee REAL DEFAULT 0,
    min_order REAL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS dishes (
    id TEXT PRIMARY KEY,
    restaurant_id TEXT NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    price REAL NOT NULL,
    category TEXT,
    available INTEGER DEFAULT 1,
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id)
);

CREATE TABLE IF NOT EXISTS option_groups (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS options (
    id TEXT PRIMARY KEY,
    group_id TEXT NOT NULL,
    name TEXT NOT NULL,
    price REAL DEFAULT 0,
    FOREIGN KEY (group_id) REFERENCES option_groups(id)
);

CREATE TABLE IF NOT EXISTS dish_option_groups (
    dish_id TEXT NOT NULL,
    group_id TEXT NOT NULL,
    PRIMARY KEY (dish_id, group_id),
    FOREIGN KEY (dish_id) REFERENCES dishes(id),
    FOREIGN KEY (group_id) REFERENCES option_groups(id)
);

CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    restaurant_id TEXT NOT NULL,
    customer_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    address TEXT,
    mode TEXT NOT NULL,
    subtotal REAL,
    discount REAL DEFAULT 0,
    delivery_fee REAL,
    service_fee REAL,
    tax REAL,
    tip REAL DEFAULT 0,
    total REAL,
    promo_code TEXT,
    created_at TEXT NOT NULL,
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id)
);

CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    dish_id TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    unit_price REAL NOT NULL,
    options_text TEXT,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (dish_id) REFERENCES dishes(id)
);

CREATE TABLE IF NOT EXISTS promo_codes (
    code TEXT PRIMARY KEY,
    min_order REAL DEFAULT 0,
    percent_off REAL DEFAULT 0,
    cap REAL,
    money_off REAL DEFAULT 0,
    free_delivery INTEGER DEFAULT 0
);
