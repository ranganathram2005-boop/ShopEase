# ShopEase – Full Stack E-Commerce

A portfolio-ready starter e-commerce application:
- React + Vite frontend
- Node.js + Express REST API
- MySQL database
- JWT authentication, bcrypt password hashing
- Product browsing/search/category filter
- Cart, checkout, order history
- Admin product CRUD

## Requirements
Node.js 18+, MySQL 8+, npm, Git.

## 1. Database setup
Open MySQL Workbench or the MySQL CLI and run `database/schema.sql`.
This creates the `shopease` database, tables, and sample products. The script can be re-run without duplicating sample products or deleting existing records.
Create a MySQL user or use your local credentials in `backend/.env`.

## 2. Backend setup
```bash
cd backend
cp .env.example .env
# Edit .env with your MySQL username/password and a long JWT_SECRET
npm install
npm run dev
```
API runs at `http://localhost:5000`; health check: `http://localhost:5000/api/health`.

To make your first account an admin, register normally, then run:
```sql
UPDATE users SET role = 'admin' WHERE email = 'your-email@example.com';
```
Do this only in your local development database.

## 3. Frontend setup
In a second terminal:
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## 4. Main API routes
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/api/health` | Public | API status |
| POST | `/api/auth/register` | Public | Create account |
| POST | `/api/auth/login` | Public | Login |
| GET | `/api/auth/me` | Login | Current user |
| GET | `/api/products` | Public | List/search/filter products |
| GET | `/api/products/:id` | Public | Product detail |
| POST | `/api/products` | Admin | Create product |
| PUT | `/api/products/:id` | Admin | Update product |
| DELETE | `/api/products/:id` | Admin | Delete product |
| POST | `/api/orders` | Login | Place order from cart |
| GET | `/api/orders/my` | Login | My orders |
| GET | `/api/orders` | Admin | All orders |

## 5. Features and usage
1. Register and log in.
2. Browse products, search by name, and filter by category.
3. Add items to the cart and change quantities.
4. Checkout by entering a delivery address.
5. Review your orders in My Orders.
6. Promote a local account to admin using the SQL command above. Admin users see the product management screen.

## 6. Project structure
```text
shopease/
  backend/
    src/
      config/ db.js
      middleware/ auth.js
      routes/ auth.routes.js products.routes.js orders.routes.js
      app.js server.js
    .env.example package.json
  database/ schema.sql
  frontend/
    src/
      components/ Navbar.jsx ProductCard.jsx
      context/ AuthContext.jsx CartContext.jsx
      pages/ Home.jsx Login.jsx Register.jsx Cart.jsx Orders.jsx Admin.jsx
      services/ api.js
      App.jsx main.jsx styles.css
    .env.example package.json index.html
```

## 7. GitHub instructions
Create an empty GitHub repository named `shopease-ecommerce`.
From the project root:
```bash
git init
git add .
git commit -m "Build ShopEase e-commerce application"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/shopease-ecommerce.git
git push -u origin main
```
Never commit `.env`, passwords, JWT secrets, or real customer data. The included `.gitignore` excludes environment files.

## 8. Important production improvements
This is a learning/portfolio foundation, not a production payment system. Before real deployment, add HTTPS, rate limiting, request validation, CSRF strategy appropriate to the auth design, secure cookie-based token storage, image upload/storage, payment gateway integration, email verification, password reset, logging, tests, backups, and deployment secrets. The checkout currently records a Cash on Delivery order; it does not charge a card.
