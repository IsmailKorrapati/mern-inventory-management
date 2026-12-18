# Inventory Management System

A full-stack Inventory Management System built using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

The application helps users manage inventory, track product quantities, monitor low-stock items, and maintain product records through an interactive dashboard.

## Features

- Add new products.
- View all products.
- View individual product details through the API.
- Update existing products.
- Delete products.
- Search products by name, SKU, or category.
- Monitor total products and stock quantities.
- Calculate total inventory value.
- Identify low-stock products using reorder levels.
- Responsive dashboard interface.

## Technology Stack

### Frontend
- React.js
- Vite
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### API Testing
- Postman

## Project Structure

```text
frigga-inventory-management/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Product.js
│   ├── controllers/
│   │   └── productController.js
│   ├── routes/
│   │   └── productRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd frigga-inventory-management
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

Base URL: `http://localhost:5000/api/products`

| Method | Endpoint | Description |
|---|---|---|
| POST | / | Create a product |
| GET | / | Retrieve all products |
| GET | /:id | Retrieve a product by ID |
| PUT | /:id | Update a product |
| DELETE | /:id | Delete a product |

## Low Stock Management

The application identifies products whose available quantity is less than or equal to their configured reorder level.

These products are marked as Low Stock on the dashboard.

## Dashboard Statistics

The dashboard displays:

- Total number of products.
- Total stock units.
- Number of low-stock products.
- Total inventory value.

## Testing

Backend API endpoints were tested using Postman.

Frontend functionality was tested through the React dashboard, including:

- Product creation.
- Product searching.
- Product editing.
- Product deletion.
- Low-stock detection.
- Inventory statistics.

## Security

- MongoDB credentials are stored in environment variables.
- The `.env` file should never be committed to GitHub.
- The `.gitignore` file should exclude environment files and dependency folders.

## Author

Developed as part of the Frigga Cloud Software Developer Intern practical assessment.