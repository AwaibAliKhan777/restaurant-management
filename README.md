# 🍽️ Restaurant Management System (Backend)

A backend application for managing restaurant operations such as menu management, order processing, table management, reservations, and inventory tracking.
Built using **Node.js, Express.js, and MongoDB**.

---

## 🚀 Features

* Menu Management (Add & View menu items)
* Order Processing
* Table Management
* Table Reservation System
* Inventory Tracking
* RESTful API Architecture
* MongoDB Database Integration

---

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB
* **ODM:** Mongoose
* **API Testing:** Postman
* **CORS Handling:** cors middleware

---

## 📂 Project Structure

```
restaurant-management
│
├── config
│   └── db.js
│
├── models
│   ├── Menu.js
│   ├── Order.js
│   ├── Table.js
│   ├── Reservation.js
│   └── Inventory.js
│
├── controllers
│   ├── menuController.js
│   ├── orderController.js
│   ├── tableController.js
│   ├── reservationController.js
│   └── inventoryController.js
│
├── routes
│   ├── menuRoutes.js
│   ├── orderRoutes.js
│   ├── tableRoutes.js
│   ├── reservationRoutes.js
│   └── inventoryRoutes.js
│
├── server.js
└── package.json
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```
git clone https://github.com/AwaibAliKhan777/restaurant-management.git
```

### 2️⃣ Navigate to the project

```
cd restaurant-management
```

### 3️⃣ Install dependencies

```
npm install
```

### 4️⃣ Start the server

```
node server.js
```

Server will run on:

```
http://localhost:5000
```

---

## 🗄️ Database Setup

Make sure **MongoDB is installed and running locally**.

Connection string used:

```
mongodb://127.0.0.1:27017/restaurantDB
```

You can view database collections using **MongoDB Compass**.

---

## 📡 API Endpoints

### Menu APIs

| Method | Endpoint | Description        |
| ------ | -------- | ------------------ |
| GET    | /menu    | Get all menu items |
| POST   | /menu    | Add new menu item  |

---

### Orders APIs

| Method | Endpoint | Description       |
| ------ | -------- | ----------------- |
| POST   | /orders  | Place a new order |

Example Request:

```json
{
  "tableId": "TABLE_OBJECT_ID",
  "items": [
    {
      "menuItem": "MENU_OBJECT_ID",
      "quantity": 2
    }
  ],
  "totalPrice": 500
}
```

---

### Table APIs

| Method | Endpoint | Description    |
| ------ | -------- | -------------- |
| GET    | /tables  | Get all tables |
| POST   | /tables  | Add new table  |

---

### Reservation APIs

| Method | Endpoint      | Description     |
| ------ | ------------- | --------------- |
| POST   | /reservations | Reserve a table |

---

### Inventory APIs

| Method | Endpoint   | Description        |
| ------ | ---------- | ------------------ |
| GET    | /inventory | View inventory     |
| POST   | /inventory | Add inventory item |

---

## 🔄 Application Flow

```
Client (Postman / Frontend)
        ↓
Express Routes
        ↓
Controllers
        ↓
Mongoose Models
        ↓
MongoDB Database
        ↓
JSON Response
```

---

## 🧪 API Testing

All APIs can be tested using **Postman**.

Example:

```
POST http://localhost:5000/menu
```

Body:

```json
{
  "name": "Burger",
  "price": 150,
  "category": "Fast Food"
}
```

---

## 📌 Future Improvements

* Frontend using React.js
* Authentication (JWT)
* Admin dashboard
* Automatic inventory updates
* Sales analytics and reports

---

## 👨‍💻 Author

**Awaib Ali Khan**

GitHub:
https://github.com/AwaibAliKhan777

---

⭐ If you like this project, feel free to star the repository!
