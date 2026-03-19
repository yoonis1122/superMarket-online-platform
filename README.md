# Supermarket Online Platform (MERN Stack)

This is a full-stack Supermarket Application with three independent parts:
1. `backend` (Node.js/Express Server)
2. `frontend` (User-facing E-commerce App)
3. `admin` (Admin Management Panel)

## 📋 Prerequisites
- **Node.js**: v16+
- **MongoDB**: Make sure MongoDB is running locally on `mongodb://localhost:27017` or update the `.env` variable.

## 🚀 How to Run the Application

You will need to run all three applications simultaneously in three separate terminal windows.

### 1. Backend Server Setup
Open a terminal and run the following:
```bash
cd backend
npm install
```

**Database Seeding**
To test the application properly, you need an Admin account and some dummy products. We've included a seeder script.
```bash
npm run data:import
```
*This will create an admin user: `admin@example.com` | Password: `password123`*

**Start Backend**
```bash
npm start
```
*The backend server runs on `http://localhost:5000`*

---

### 2. Frontend Application Setup (Customer Portal)
Open a *second* terminal and run the following:
```bash
cd frontend
npm run dev
```
*The frontend application runs on `http://localhost:5173`. You can register a new account here or checkout items!*

---

### 3. Admin Application Setup (Admin Dashboard)
Open a *third* terminal and run the following:
```bash
cd admin
npm run dev
```
*The admin application runs on `http://localhost:5174`.*

To log in to the admin panel:
- **Email**: `admin@example.com`
- **Password**: `password123`

## 💳 Stripe Payment (Test Mode)
The checkout system is fully integrated with Stripe in test mode. 
When proceeding to the Stripe checkout, use the following test credit card:
- **Card number**: `4242 4242 4242 4242`
- **MM/YY**: Any future date (e.g., `12/30`)
- **CVC**: Any 3 numbers (e.g., `123`)

If the card succeeds, you will be redirected to the Success page and you'll see the Order confirmed in the Admin Orders panel.

## Features
- Complete Authentication (JWT)
- Role Based Authorization (User vs Admin)
- Full Admin Dashboard & CRUD for products and users
- Live Stripe Integration
- Redux-like global state with React Context API
- Complete Toast notification feedback logic
