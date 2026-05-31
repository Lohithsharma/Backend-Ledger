# Backend Ledger API

A secure backend ledger system built using Node.js, Express.js, MongoDB, Mongoose, JWT Authentication, OAuth2 Email Notifications, and Double-Entry Ledger Accounting.

## Features

* User Authentication
* JWT Authorization
* Account Creation
* Initial Fund Allocation
* Money Transfer Between Accounts
* Double Entry Ledger System
* Idempotent Transactions
* Transaction Status Tracking
* Email Notifications
* MongoDB Integration
* Secure Middleware-Based Access Control

---

# Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* Nodemailer
* Google OAuth2
* Cookie Parser
* bcryptjs

---

# Project Structure

```bash
src/
│
├── controllers/
├── models/
├── routes/
├── middlewares/
├── services/
├── config/
├── app.js
└── server.js
```

---

# Authentication Endpoints

## Register User

### POST

```http
/api/auth/register
```

### Request Body

```json
{
  "name":"Lohith",
  "email":"user@gmail.com",
  "password":"123456"
}
```

### Response

```json
{
  "message":"User registered successfully"
}
```

---

## Login User

### POST

```http
/api/auth/login
```

### Request Body

```json
{
  "email":"user@gmail.com",
  "password":"123456"
}
```

### Response

```json
{
  "message":"Login successful",
  "token":"jwt_token"
}
```

---

## Logout User

### POST

```http
/api/auth/logout
```

---

# Account Endpoints

## Create Account

### POST

```http
/api/accounts/create
```

### Protected Route

---

## Get My Account

### GET

```http
/api/accounts/me
```

### Protected Route

---

## Get Account Balance

### GET

```http
/api/accounts/balance/:accountId
```

### Protected Route

---

# Transaction Endpoints

## Create Transaction

### POST

```http
/api/transactions/create
```

### Protected Route

### Request Body

```json
{
  "fromAccount":"account_id_1",
  "toAccount":"account_id_2",
  "amount":2000,
  "idempotencyKey":"unique_uuid"
}
```

### Success Response

```json
{
  "message":"Transaction completed successfully"
}
```

---

## Add Initial Funds

### POST

```http
/api/transactions/initial-funds
```

### System User Protected Route

### Request Body

```json
{
  "toAccount":"account_id",
  "amount":10000,
  "idempotencyKey":"unique_uuid"
}
```

---

## Get Transaction By Id

### GET

```http
/api/transactions/:transactionId
```

### Protected Route

---

## Get All Transactions

### GET

```http
/api/transactions
```

### Protected Route

---

# Ledger Endpoints

## Get Ledger Entries

### GET

```http
/api/ledger/:accountId
```

### Protected Route

---

# Transaction Flow

1. User initiates transaction.
2. Request validation.
3. Account validation.
4. Balance verification.
5. Pending transaction creation.
6. Debit ledger entry creation.
7. Credit ledger entry creation.
8. Transaction status updated to completed.
9. Email notification sent.

---

# Double Entry Accounting

For every transaction:

```text
Sender Account   -> DEBIT
Receiver Account -> CREDIT
```

Example:

```text
A sends ₹2000 to B

A = -2000
B = +2000
```

---

# How To Run Locally

## 1. Clone Repository

```bash
git clone https://github.com/Lohithsharma/Backend-Ledger.git
```

---

## 2. Move Into Project Folder

```bash
cd Backend-Ledger
```

---

## 3. Install Dependencies

```bash
npm install
```

---

## 4. Create `.env` File

Create a `.env` file in the root directory.

Example:

```env
PORT=3000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret

EMAIL_USER=your_email
CLIENT_ID=your_google_client_id
CLIENT_SECRET=your_google_client_secret
REFRESH_TOKEN=your_refresh_token
```

---

## 5. Start MongoDB

Make sure MongoDB is running locally or use MongoDB Atlas.

---

## 6. Start Development Server

```bash
npm run dev
```

---

## 7. Server Running

If everything works correctly, you should see:

```bash
Connected to MongoDB
Email server is ready
Server running on port 3000
```

---

## 8. Test APIs

Use:

* Postman
* Thunder Client
* Insomnia

Base URL:

```txt
http://localhost:3000
```

---

# Environment Variables

Create a `.env` file.

```env
PORT=3000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret

EMAIL_USER=your_email
CLIENT_ID=your_google_client_id
CLIENT_SECRET=your_google_client_secret
REFRESH_TOKEN=your_refresh_token
```

---

# Security Features

* JWT Authentication
* Password Hashing
* Protected Routes
* Idempotency Keys
* OAuth2 Email Authentication
* Account Status Validation
* Duplicate Transaction Prevention

---

# Future Improvements

* Transaction Reversal
* Admin Dashboard
* Rate Limiting
* Redis Caching
* Transaction Analytics
* Audit Logs
* Role Based Access Control
* Webhooks

---

# Author

**Maganti Venkata Lohith Sharma**

B.Tech CSE | Full Stack Developer

GitHub: [https://github.com/Lohithsharma-github](https://github.com/Lohithsharma)

LinkedIn: [https://www.linkedin.com/in/lohith-sharma-09b602293/](https://www.linkedin.com/in/lohith-sharma-09b602293/)

---

## License

This project is developed for learning, portfolio, and backend system design practice.
