# 🛍️ AlphaShop — E-Commerce Website

A fully functional e-commerce web application with product browsing, user authentication, shopping cart, and order placement.

---

## 🚀 Quick Start

### Option A — Works Immediately (No Server Needed)
Just open `client/index.html` in any browser. The app will use mock data and localStorage automatically.

### Option B — Full Backend (MongoDB + Node.js)

**Prerequisites:** Node.js & MongoDB installed

1. **Start MongoDB** (run in a new terminal):
   ```
   mongod
   ```

2. **Install dependencies & start server** — double-click `start.bat`  
   OR run manually:
   ```
   cd client/server/config
   npm install
   node server.js
   ```

3. Open `client/index.html` in your browser

---

## ✨ Features

| Feature | Mock Mode | Full Server Mode |
|---|---|---|
| Browse products | ✅ 12 seeded products | ✅ From MongoDB |
| Search & filter | ✅ | ✅ |
| User registration | ✅ localStorage | ✅ JWT + MongoDB |
| User login | ✅ localStorage | ✅ JWT + MongoDB |
| Shopping cart | ✅ | ✅ |
| Place orders | ✅ localStorage | ✅ MongoDB |
| Persistent cart | ✅ | ✅ |
| Product detail page | ✅ | ✅ |
| Related products | ✅ | ✅ |

---

## 📁 Project Structure

```
├── start.bat                    ← Double-click to start backend
├── client/
│   ├── index.html               ← Home / Product listing
│   ├── auth.html                ← Login & Register
│   ├── product.html             ← Product detail
│   ├── app.js                   ← All frontend logic
│   └── server/
│       └── config/
│           ├── server.js        ← Express app
│           ├── db.js            ← MongoDB connection
│           ├── package.json
│           ├── models/
│           │   └── schemas.js   ← User, Product, Order models
│           └── routes/
│               ├── auth.js      ← /api/auth/*
│               ├── product.js   ← /api/products/*
│               └── orders.js    ← /api/orders/*
```

---

## 🛠️ API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Create account |
| POST | /api/auth/login | Login → JWT |
| GET | /api/auth/me | Get current user |
| GET | /api/products | List all (filter: `?category=&search=`) |
| GET | /api/products/:id | Single product |
| POST | /api/orders | Place order (auth required) |
| GET | /api/orders/mine | My orders (auth required) |

---

## 🎨 Technology Stack

- **Frontend:** HTML5, Tailwind CSS (CDN), Vanilla JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB + Mongoose
- **Auth:** JWT + bcryptjs
