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


## AI-Assisted Development Using Code0

Code0 was used as an AI development assistant during the development of the MERN Inventory Management System. Its analysis helped improve understanding of the project architecture, backend APIs, database interactions, and development practices.

### Activity 1: Project Architecture Analysis

**Task given to Code0:** Analyze the MERN project structure, frontend-backend communication, MongoDB integration, major files, and the complete product creation workflow.

**How Code0 helped:** Code0 analyzed the project and explained the responsibilities of React components, Express routes, controllers, Mongoose models, and database connections.

**Independent verification:** Verified the project folder structure, API endpoints, database integration, and product creation workflow. CRUD operations were also tested through Postman and the frontend.

**Outcome:** Gained a clearer understanding of the overall MERN architecture, individual module responsibilities, and the flow of data between the frontend, backend, and database.

### Activity 2: Backend API Analysis

**Task given to Code0:** Analyze the backend API implementation, including Express configuration, product routes, controller logic, MongoDB operations, validation, error handling, and HTTP status codes.

**How Code0 helped:** Code0 explained the five CRUD endpoints, controller responsibilities, Mongoose operations, request-response flows, and potential backend improvements.

**Independent verification:** Checked the actual `productRoutes.js` implementation and confirmed the five CRUD route mappings. Also identified an inaccurate file-reference observation in Code0's analysis.

**Outcome:** Improved understanding of REST API implementation, backend request handling, database operations, and potential areas for validation and security improvements.

### AI-Assisted Development Reflection

Code0 helped explain existing code and identify areas that could be improved. Its suggestions were treated as recommendations rather than automatically accepted changes. Independent code inspection and application testing were important parts of validating the analysis.

### Activity 3: Frontend Component and API Integration Analysis

**Task given to Code0:** Analyze the React frontend, component structure, Axios API integration, state management, CRUD operations, search functionality, loading states, and potential UI/UX improvements.

**How Code0 helped:** Code0 analyzed the main React component (`App.jsx`), explained the responsibilities of React state variables, and described how Axios communicates with the Express backend. It also explained the product creation, editing, deletion, and search workflows.

**Independent verification:** Ran the frontend application and tested product creation, editing, deletion, and search functionality. Verified that the frontend communicates with the backend API and displays inventory data.

**Potential improvements identified:**
- Replace browser alerts with better inline notifications.
- Introduce pagination for larger inventories.
- Improve client-side form validation.
- Improve error feedback and loading indicators.
- Consider optimizing search functionality.

**Outcome:** Developed a better understanding of React state management, component responsibilities, API integration, and frontend-user interaction workflows.

### Activity 4: Testing and Debugging Analysis

**Task given to Code0:** Analyze the MERN Inventory Management System from a testing and debugging perspective, focusing on CRUD APIs, input validation, duplicate SKU handling, database errors, frontend error handling, and edge cases.

**How Code0 helped:** Code0 generated potential test scenarios for all five API endpoints, identified possible validation and error-handling gaps, and suggested improvements for database reliability and frontend feedback.

**Key areas identified for improvement:**
- Invalid MongoDB ObjectId handling.
- Duplicate SKU validation during product updates.
- Input validation and error responses.
- Safer update operations to prevent unintended field modifications.
- Improved frontend error messages and loading states.
- Pagination for larger product inventories.
- Database connection retry and graceful shutdown handling.

**Testing recommendations:** Code0 suggested testing valid and invalid CRUD requests, duplicate SKUs, missing fields, invalid IDs, backend connection failures, search functionality, low-stock detection, and complete CRUD workflows.

**Independent verification:** Existing CRUD functionality was tested using Postman and the frontend. The suggested edge cases and additional test scenarios were documented for further testing.

**Outcome:** Developed a better understanding of API testing, debugging strategies, edge-case handling, and the importance of validating application behavior before deployment.

### Activity 5: Code Quality and Maintainability Analysis

**Task given to Code0:** Evaluate the overall code quality of the MERN Inventory Management System, including project structure, naming conventions, maintainability, security, performance, error handling, and production readiness.

**How Code0 helped:** Code0 reviewed the frontend and backend architecture, identified strengths and weaknesses, and suggested practical improvements for maintainability, security, and performance.

**Key strengths identified:**
- Clear backend MVC architecture.
- Consistent naming conventions.
- Separation of frontend and backend.
- Organized API routes and controller responsibilities.
- Functional CRUD operations.

**Improvement opportunities identified:**
- Break the large `App.jsx` component into smaller reusable components.
- Improve backend validation and error handling.
- Restrict CORS origins for production.
- Introduce pagination and server-side search.
- Improve frontend notifications and loading states.
- Add unit, integration, and end-to-end tests.

**Independent verification:** Reviewed the existing project structure and compared Code0's recommendations with the implemented frontend and backend files.

**Outcome:** Gained a better understanding of software maintainability, clean architecture, security considerations, performance optimization, and production-readiness practices.