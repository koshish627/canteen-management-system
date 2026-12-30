# Canteen Management System

An Online Canteen Management System built with the **MERN stack** (MongoDB, Express.js,
React, Node.js), developed as a project for the Bachelor in Computer Application program,
Nepathya College, Tribhuvan University — based on the accompanying project proposal.

## Folder Structure

```
canteen-management-system/
├── backend/     # Node.js + Express + MongoDB REST API
└── frontend/    # React (Vite) client application
```

## Features (per the proposal's objectives)

- **Menu Management** — Admin can add, view, update, and delete food items (name, category,
  price, description, image, stock).
- **Category Management** — Organize food items into categories (Breakfast, Lunch, Snacks,
  Beverages, Desserts).
- **Order Management** — Customers browse the menu, add items to a cart, and place orders.
  Admin views all orders and updates status (`Pending → Preparing → Ready → Completed`, or
  `Cancelled`).
- **Inventory Management** — Admin tracks ingredient/stock levels with reorder-level alerts.
- **Billing & Payment** — A bill is automatically generated whenever an order is placed;
  Admin can mark bills as paid.
- **User Account Management** — Secure JWT authentication with role-based access
  (Admin / Customer). Admin can manage all user accounts.

## Tech Stack

| Layer      | Technology            |
|------------|------------------------|
| Frontend   | React 18, React Router, Axios, Vite |
| Backend    | Node.js, Express.js    |
| Database   | MongoDB, Mongoose      |
| Auth       | JWT, bcryptjs          |

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB running locally (or a MongoDB Atlas connection string)

### 1. Backend Setup

```bash
cd backend
cp .env.example .env     # edit MONGO_URI / JWT_SECRET if needed
npm install
npm run seed              # creates a demo admin, categories, menu items, inventory
npm run dev                # starts the API on http://localhost:5000
```

Demo admin login (created by `npm run seed`):
- **Email:** admin@canteen.com
- **Password:** Admin@123

### 2. Frontend Setup

Open a second terminal:

```bash
cd frontend
cp .env.example .env      # edit VITE_API_URL if your backend runs elsewhere
npm install
npm run dev                # starts the React app on http://localhost:5173
```

Visit **http://localhost:5173** in your browser.

- Register a new account to use it as a **Customer** (browse menu, order, track status).
- Log in with the seeded admin account to use the **Admin Dashboard** (manage menu,
  categories, inventory, orders, billing, users).

## API Overview

| Method | Endpoint                     | Access        | Description                         |
|--------|-------------------------------|---------------|--------------------------------------|
| POST   | /api/auth/register             | Public        | Register as a customer               |
| POST   | /api/auth/login                | Public        | Log in, returns JWT                  |
| GET    | /api/auth/me                   | Private       | Get logged-in user profile           |
| GET/POST/PUT/DELETE | /api/categories   | Public read / Admin write | Category CRUD           |
| GET/POST/PUT/DELETE | /api/menu         | Public read / Admin write | Menu item CRUD           |
| GET/POST/PUT/DELETE | /api/inventory    | Admin only    | Inventory CRUD                       |
| GET/POST            | /api/orders       | Private       | List / place orders                  |
| PUT    | /api/orders/:id/status          | Admin only    | Update order status                  |
| PUT    | /api/orders/:id/cancel          | Customer only | Cancel own pending order              |
| GET    | /api/bills                      | Private       | List bills (own or all for admin)    |
| PUT    | /api/bills/:id/pay               | Admin only    | Mark bill as paid                    |
| GET/POST/PUT/DELETE | /api/users        | Admin only    | User account management              |

## Notes

- Ordering automatically deducts stock from the relevant menu items and generates a bill.
- Cancelling a **Pending** order restores stock.
- The system follows the **Waterfall Model** described in the proposal:
  Requirement Analysis → System Design → Implementation → Testing → Deployment.
- Passwords are hashed with bcrypt; API access is protected using JWT and role-based
  middleware (`admin` / `customer`).
