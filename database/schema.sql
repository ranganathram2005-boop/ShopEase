
 
CREATE DATABASE IF NOT EXISTS shopease
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE shopease;

CREATE TABLE IF NOT EXISTS users (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(190) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('customer', 'admin') NOT NULL DEFAULT 'customer',
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS products (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(160) NOT NULL,
  description TEXT NULL,
  category VARCHAR(80) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  image_url TEXT NULL,
  stock INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_products_category (category),
  KEY idx_products_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS orders (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id BIGINT UNSIGNED NOT NULL,
  total DECIMAL(10, 2) NOT NULL,
  address TEXT NOT NULL,
  payment_method VARCHAR(40) NOT NULL DEFAULT 'Cash on Delivery',
  status ENUM('Placed', 'Processing', 'Shipped', 'Delivered', 'Cancelled') NOT NULL DEFAULT 'Placed',
  created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY fk_orders_user (user_id),
  CONSTRAINT fk_orders_user FOREIGN KEY (user_id) REFERENCES users (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS order_items (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  order_id BIGINT UNSIGNED NOT NULL,
  product_id BIGINT UNSIGNED NOT NULL,
  product_name VARCHAR(160) NOT NULL,
  quantity INT NOT NULL,
  unit_price DECIMAL(10, 2) NOT NULL,
  PRIMARY KEY (id),
  KEY fk_items_order (order_id),
  KEY fk_items_product (product_id),
  CONSTRAINT fk_items_order FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE CASCADE,
  CONSTRAINT fk_items_product FOREIGN KEY (product_id) REFERENCES products (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO products (id, name, description, category, price, image_url, stock) VALUES
  (1, 'Everyday Sneakers', 'Comfortable sneakers for daily use.', 'Fashion', 1499.00, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700', 25),
  (2, 'Classic Backpack', 'Durable backpack for work and travel.', 'Accessories', 999.00, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700', 18),
  (3, 'Wireless Headphones', 'Wireless headphones with rich sound.', 'Electronics', 2299.00, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700', 12),
  (4, 'Smart Watch', 'A stylish smartwatch for everyday activity.', 'Electronics', 3199.00, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700', 10),
  (5, 'Cotton T-Shirt', 'Soft cotton crew-neck T-shirt.', 'Fashion', 599.00, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700', 40),
  (6, 'Desk Lamp', 'Minimal LED desk lamp for your workspace.', 'Home', 799.00, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700', 8),
  (7, 'Men''s Jeans Pants', 'Classic blue denim jeans for everyday wear.', 'Fashion', 1499.00, 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=700', 20),
  (8, 'Mobile Phone', 'Modern smartphone with a bright display and all-day battery.', 'Electronics', 15999.00, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700', 15),
  (9, 'Laptop', 'Lightweight laptop for work, study, and everyday browsing.', 'Electronics', 54999.00, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700', 8),
  (10, 'Men''s Shoes', 'Comfortable casual shoes designed for daily use.', 'Fashion', 2499.00, 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=700', 16);