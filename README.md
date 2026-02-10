# 🔗 URL Shortener API

A **secure, JWT-based URL Shortener backend** built with **Node.js, Express, PostgreSQL, and Drizzle ORM**.
Users can register, login, shorten URLs, view their own shortened URLs, delete them, and use short codes to redirect to original URLs.

This project is designed with **authentication, ownership checks, clean architecture, and production-style practices**.

---

## 🚀 Features

* 🔐 User Authentication (JWT based)
* ✂️ Shorten long URLs into short codes
* 🔁 Redirect short code → original URL
* 📄 Fetch all URLs created by logged-in user
* ❌ Delete only your own URLs
* 🧠 Clean separation: routes, services, models
* 🗄 PostgreSQL + Drizzle ORM

---

## 🛠 Tech Stack

* **Node.js**
* **Express.js**
* **PostgreSQL**
* **Drizzle ORM**
* **JWT Authentication**
* **Zod** (request validation)
* **NanoID** (short code generation)

---

## 📁 Project Structure

```
Url-shortner/
│
├── routes/
│   ├── user.route.js
│   └── url.route.js
│
├── services/
│   └── url.service.js
│
├── models/
│   ├── user.model.js
│   └── url.model.js
│
├── middlewares/
│   └── auth.middleware.js
│
├── validations/
│   └── request.validation.js
│
├── db/
│   └── index.js
│
├── utils/
│   └── token.js
│
├── .env
├── server.js
└── README.md
```

---

## 🔐 Authentication Flow

1. User logs in / registers
2. Server returns a **JWT token**
3. Token is sent in headers for protected routes:

```
Authorization: Bearer <JWT_TOKEN>
```

The middleware decodes the token and attaches:

```js
req.user = { id: userId }
```

---

## 📌 API Endpoints

### 🔹 User Routes

| Method | Endpoint         | Description       |
| ------ | ---------------- | ----------------- |
| POST   | `/user/register` | Register new user |
| POST   | `/user/login`    | Login user        |

---

### 🔹 URL Routes

#### ➕ Shorten URL

```
POST /shorten
```

**Headers:**

```
Authorization: Bearer <token>
```

**Body:**

```json
{
  "url": "https://google.com",
  "code": "optional-custom-code"
}
```

---

#### 📄 Get User URLs

```
GET /codes
```

Returns all URLs created by logged-in user.

---

#### ❌ Delete URL

```
DELETE /:id
```

Deletes URL **only if it belongs to the logged-in user**.

---

#### 🔁 Redirect Short URL

```
GET /:shortCode
```

Redirects to original URL.

Example:

```
http://localhost:8080/abc123
```

---

## 🗄 Database Schema (URLs)

```ts
urlsTable = {
  id: uuid (PK),
  shortCode: varchar (unique),
  target_URL: text,
  userId: uuid (FK),
  createdAt: timestamp,
  updatedAt: timestamp
}
```

---

## ▶️ How to Run Locally

### 1️⃣ Clone the repo

```bash
git clone <repo-url>
cd Url-shortner
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Setup environment variables

Create `.env` file:

```
DATABASE_URL=postgres://...
JWT_SECRET=your_secret_key
```

### 4️⃣ Start server

```bash
npm run dev
```

Server will run on:

```
http://localhost:8080
```

---

## 🧪 Testing

Use **Thunder Client / Postman**:

* Select correct HTTP method (POST / GET / DELETE)
* Always include JWT token for protected routes

---

## 🎯 Learning Outcomes

* JWT authentication & middleware flow
* REST API design
* Ownership-based authorization
* Drizzle ORM with PostgreSQL
* Clean backend folder structure

---

## 👨‍💻 Author

**Sudeep Sahu**
B.Tech CSE | MERN Stack Developer

---

⭐ If you like this project, don’t forget to star the repo!
