📦 MERN Inventory Management System

A full-stack Inventory Management System developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js). This application helps manage products, monitor stock levels, and maintain inventory efficiently through a user-friendly dashboard.

✨ Features

Dashboard Overview: View inventory statistics, including total products and stock quantities.

Add Products: Add new products with details such as name, SKU, category, price, quantity, and reorder level.

View Products: Display all available inventory items.

Update Products: Edit existing product information.

Delete Products: Remove products from inventory.

Search Functionality: Search products by name or SKU.

Low Stock Alerts: Identify products whose quantities have reached or fallen below their reorder levels.

Responsive Interface: Clean dashboard layout for convenient inventory management.

🛠️ Tech Stack

Technology

Purpose

MongoDB

Database

Express.js

Backend framework

React.js

Frontend library

Node.js

Runtime environment

Mongoose

MongoDB object modeling

Axios

API communication

Vite

Frontend development tool

CSS

Styling

📁 Project Structure

mern-inventory-management/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── productController.js
│   ├── models/
│   │   └── Product.js
│   ├── routes/
│   │   └── productRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md

⚙️ Installation and Setup

Prerequisites

Node.js and npm

MongoDB Atlas account or local MongoDB installation

Git

1. Clone the Repository

git clone https://github.com/IsmailKorrapati/mern-inventory-management.git
cd mern-inventory-management

2. Backend Setup

cd backend
npm install

Create a .env file inside the backend directory:

PORT=5000
MONGODB_URI=your_mongodb_connection_string

Start the backend server:

npm run dev

Backend URL:

http://localhost:5000

3. Frontend Setup

Open a second terminal:

cd frontend
npm install
npm run dev

Open the local URL displayed in the terminal, usually:

http://localhost:5173

🔗 API Endpoints

Base URL: http://localhost:5000/api/products

HTTP Method

Endpoint

Description

POST

/

Create a new product

GET

/

Retrieve all products

GET

/:id

Retrieve a product by ID

PUT

/:id

Update product details

DELETE

/:id

Delete a product

📊 Inventory Management

Each product contains:

Product Name

SKU

Description

Category

Price

Quantity

Reorder Level

The application identifies low-stock products by comparing available quantity with the configured reorder level.

🔐 Security

MongoDB connection details are stored in environment variables.

.env files are excluded from version control using .gitignore.

Database operations are handled through Mongoose.

👨‍💻 Author

Ismail Korrapati

GitHub: https://github.com/IsmailKorrapati

📌 Project Status

Core inventory management functionality implemented and tested, including product creation, retrieval, updating, deletion, searching, and low-stock monitoring.

## 📸 Application Screenshots

### 1. Inventory Dashboard
![Inventory Dashboard](frontend/public/screenshots/dashboard.png)

### 2. Add Product
![Add Product](frontend/public/screenshots/add-product.png)

### 3. Low Stock Alert
![Low Stock Alert](frontend/public/screenshots/low-stock.png)

### 4. Search Products
![Search Products](frontend/public/screenshots/search-product.png)