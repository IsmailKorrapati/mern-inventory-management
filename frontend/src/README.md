MERN Inventory Management System

A full-stack Inventory Management System built using the MERN stack (MongoDB, Express.js, React.js, and Node.js). The application helps users manage products, monitor stock levels, and track inventory efficiently.

Features

Add new products to inventory.

View all available products.

Edit existing product details.

Delete products.

Search products by name or SKU.

Monitor total products and inventory quantity.

Identify low-stock products using reorder levels.

Responsive dashboard interface.

Tech Stack

Frontend

React.js

Vite

Axios

CSS

Backend

Node.js

Express.js

MongoDB

Mongoose

Project Structure

mern-inventory-management/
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
└── .gitignore

Installation and Setup

1. Clone the repository

git clone https://github.com/IsmailKorrapati/mern-inventory-management.git
cd mern-inventory-management

2. Configure the backend

cd backend
npm install

Create a .env file inside the backend directory:

PORT=5000
MONGODB_URI=your_mongodb_connection_string

Replace the placeholder with your MongoDB connection string.

Start the backend:

npm run dev

The backend runs at:

http://localhost:5000

3. Configure the frontend

Open a second terminal:

cd frontend
npm install
npm run dev

Open the Vite URL displayed in the terminal, usually:

http://localhost:5173

API Endpoints

Base URL: http://localhost:5000/api/products

Method

Endpoint

Description

POST

/

Create a product

GET

/

Retrieve all products

GET

/:id

Retrieve a product by ID

PUT

/:id

Update a product

DELETE

/:id

Delete a product

Inventory Management

Each product includes:

Product name

SKU

Description

Category

Price

Quantity

Reorder level

Products are identified as low stock when their available quantity reaches or falls below their configured reorder level.

Security

Environment variables are used for database configuration.

Sensitive .env files are excluded from Git using .gitignore.

Author

Ismail Korrapati

GitHub: https://github.com/IsmailKorrapati