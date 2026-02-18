# 🚀 ERP Management System (MERN Stack)

A full-featured Enterprise Resource Planning (ERP) web application built using the MERN Stack (MongoDB, Express, React, Node.js).

This system helps businesses manage products, customers, suppliers, sales orders, purchase orders, GRN (Goods Receipt Notes), invoices, and user roles with secure authentication and role-based access control.

---

## 📌 Project Overview

This ERP system is designed for mid-sized businesses to streamline operations and centralize business data.

### 🎯 Objective
Build a scalable, secure, and responsive ERP platform with:

- JWT Authentication  
- Role-Based Access Control  
- Dashboard Analytics  
- Inventory & Product Management  
- Sales & Purchase Workflow  
- Invoice Generation (PDF Export)  

---

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router v6
- Redux Toolkit / Context API
- Axios
- Material UI / Bootstrap
- Chart.js / Recharts
- React Toastify
- Formik + Yup / React Hook Form
- jsPDF

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt (Password Hashing)
- Joi / express-validator
- Swagger / Postman (API Docs)

### Deployment
- Frontend → Vercel
- Backend → Render / Heroku
- Database → MongoDB Atlas

---

## ✨ Features

### 🔐 Authentication & Authorization
- User Registration
- Secure Login (JWT)
- Password Hashing (bcrypt)
- Role-based Access (Admin, Sales, Purchase, Inventory)
- Protected Routes
- Session Expiration Handling

### 📊 Dashboard
- Business Metrics Overview
- Charts & Analytics
- Sales and Purchase Insights

### 📦 Product Management
- Add / Edit / Delete Products
- Search & Filter
- Pagination Support
- Stock & Reorder Level Tracking

### 👥 Customer & Supplier Management
- CRUD Operations
- Contact & Address Storage
- Linked to Orders

### 🛒 Sales Orders
- Create & Update Sales Orders
- Linked to Customers
- Status Tracking
- Automatic Invoice Linking

### 🏢 Purchase Orders
- Create & Update Purchase Orders
- Linked to Suppliers
- Status Tracking

### 📥 GRN (Goods Receipt Note)
- Linked to Purchase Orders
- Updates Inventory Stock
- Maintains Record of Received Goods

### 🧾 Invoice Module
- Generate Invoice from Sales Order
- Store Invoice Records
- Export Invoice as PDF

---

## 📂 Project Structure

ERP-system/
│
├── client/              # React Frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   ├── routes/
│   │   └── utils/
│
├── server/              # Node.js Backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   └── utils/
│
├── .env
├── package.json
└── README.md

---

## 🔗 API Endpoints

### Users
POST   /api/register  
POST   /api/login  
GET    /api/users        (Admin only)

### Products
GET    /api/products  
POST   /api/products  
PUT    /api/products/:id  
DELETE /api/products/:id  

### Customers
GET    /api/customers  
POST   /api/customers  
PUT    /api/customers/:id  
DELETE /api/customers/:id  

### Suppliers
GET    /api/suppliers  
POST   /api/suppliers  
PUT    /api/suppliers/:id  
DELETE /api/suppliers/:id  

### Sales Orders
GET    /api/sales-orders  
POST   /api/sales-orders  
PUT    /api/sales-orders/:id  

### Purchase Orders
GET    /api/purchase-orders  
POST   /api/purchase-orders  
PUT    /api/purchase-orders/:id  

### GRN
POST   /api/grn  

### Invoices
POST   /api/invoices  
GET    /api/invoices  
GET    /api/invoices/:id  

---

## 🗄️ Database Collections

- users (name, email, password, role)
- products (title, SKU, price, stock, reorderLevel)
- customers
- suppliers
- salesOrders
- purchaseOrders
- grns
- invoices

---

## 🔒 Security Implementation

- JWT-based authentication
- Role-based middleware
- Password hashing with bcrypt
- Centralized error handling
- API validation
- Protected routes in frontend

---

## 🚀 Installation Guide

### 1️⃣ Clone Repository

git clone https://github.com/pkotisaiprakash/ERP-system.git  
cd ERP-system  

### 2️⃣ Backend Setup

cd server  
npm install  

Create `.env` file:

PORT=5000  
MONGO_URI=your_mongodb_connection_string  
JWT_SECRET=your_secret_key  

Run server:

npm run dev  

### 3️⃣ Frontend Setup

cd client  
npm install  
npm start  

---

## 🧪 Testing

Backend → Jest  
Frontend → React Testing Library  

---

## 📅 Development Roadmap

Week 1 → Project setup, Authentication  
Week 2 → Product & User CRUD  
Week 3 → Orders, Dashboard, GRN  
Week 4 → Invoice Module & Integration  
Week 5 → Testing & Deployment  

---

## 🌟 Optional Enhancements

- Stripe / PayPal Integration  
- Email Inventory Alerts  
- Real-time Dashboard (Socket.IO)  
- Excel Export  
- File Upload (Product Images)  

---

## 🏁 Deployment

Frontend → Vercel  
Backend → Render  
Database → MongoDB Atlas  

---

## 👨‍💻 Author

Koti Sai Prakash  
B.Tech CSE  
Full Stack MERN Developer  

---

## 📜 License

This project is licensed under the MIT License.
