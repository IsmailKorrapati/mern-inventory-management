import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api/products";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const initialForm = {
    name: "",
    sku: "",
    description: "",
    category: "",
    price: "",
    quantity: "",
    reorderLevel: 5,
  };

  const [form, setForm] = useState(initialForm);

  // Fetch all products
  const fetchProducts = async () => {
    try {
      setError("");
      const response = await axios.get(API);
      setProducts(response.data.data);
    } catch (err) {
      setError("Unable to load products. Check whether backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle form inputs
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add or update product
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const productData = {
        ...form,
        price: Number(form.price),
        quantity: Number(form.quantity),
        reorderLevel: Number(form.reorderLevel),
      };

      if (editingId) {
        await axios.put(`${API}/${editingId}`, productData);
        alert("Product updated successfully!");
      } else {
        await axios.post(API, productData);
        alert("Product added successfully!");
      }

      setForm(initialForm);
      setEditingId(null);
      fetchProducts();
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong!");
    }
  };

  // Edit product
  const handleEdit = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name,
      sku: product.sku,
      description: product.description || "",
      category: product.category || "",
      price: product.price,
      quantity: product.quantity,
      reorderLevel: product.reorderLevel,
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete product
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      await axios.delete(`${API}/${id}`);
      alert("Product deleted successfully!");
      fetchProducts();
    } catch (err) {
      alert(err.response?.data?.message || "Unable to delete product");
    }
  };

  const lowStock = products.filter(
    (p) => p.quantity <= p.reorderLevel
  );

  const filteredProducts = products.filter((p) =>
    `${p.name} ${p.sku} ${p.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>InventoryPro</h1>
          <p>Inventory Management Dashboard</p>
        </div>
        <span className="status">● System Online</span>
      </header>

      <main className="container">
        <section className="welcome">
          <div>
            <h2>Dashboard Overview</h2>
            <p>Manage your products and monitor stock levels.</p>
          </div>
        </section>

        {error && <p className="error">{error}</p>}

        <section className="stats">
          <div className="stat-card">
            <span>Total Products</span>
            <h2>{products.length}</h2>
          </div>

          <div className="stat-card">
            <span>Total Stock Units</span>
            <h2>
              {products.reduce((sum, p) => sum + p.quantity, 0)}
            </h2>
          </div>

          <div className="stat-card">
            <span>Low Stock Items</span>
            <h2 className="warning">{lowStock.length}</h2>
          </div>

          <div className="stat-card">
            <span>Total Inventory Value</span>
            <h2>
              ₹
              {products
                .reduce((sum, p) => sum + p.price * p.quantity, 0)
                .toLocaleString("en-IN")}
            </h2>
          </div>
        </section>

        <section className="panel">
          <h2>{editingId ? "Edit Product" : "Add New Product"}</h2>

          <form onSubmit={handleSubmit} className="product-form">
            <input
              name="name"
              placeholder="Product Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              name="sku"
              placeholder="SKU"
              value={form.sku}
              onChange={handleChange}
              required
            />

            <input
              name="description"
              placeholder="Description"
              value={form.description}
              onChange={handleChange}
            />

            <input
              name="category"
              placeholder="Category"
              value={form.category}
              onChange={handleChange}
              required
            />

            <input
              name="price"
              type="number"
              min="0"
              step="0.01"
              placeholder="Price"
              value={form.price}
              onChange={handleChange}
              required
            />

            <input
              name="quantity"
              type="number"
              min="0"
              placeholder="Quantity"
              value={form.quantity}
              onChange={handleChange}
              required
            />

            <input
              name="reorderLevel"
              type="number"
              min="0"
              placeholder="Reorder Level"
              value={form.reorderLevel}
              onChange={handleChange}
              required
            />

            <div className="form-actions">
              <button type="submit" className="primary-btn">
                {editingId ? "Update Product" : "Add Product"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => {
                    setEditingId(null);
                    setForm(initialForm);
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="panel">
          <div className="table-heading">
            <h2>Product Inventory</h2>
            <input
              className="search"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {loading ? (
            <p>Loading products...</p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>SKU</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredProducts.map((product) => (
                    <tr key={product._id}>
                      <td>{product.name}</td>
                      <td>{product.sku}</td>
                      <td>{product.category}</td>
                      <td>₹{product.price.toLocaleString("en-IN")}</td>
                      <td>{product.quantity}</td>
                      <td>
                        <span
                          className={
                            product.quantity <= product.reorderLevel
                              ? "badge low"
                              : "badge good"
                          }
                        >
                          {product.quantity <= product.reorderLevel
                            ? "Low Stock"
                            : "In Stock"}
                        </span>
                      </td>
                      <td>
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(product)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(product._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filteredProducts.length === 0 && (
                    <tr>
                      <td colSpan="7" className="empty">
                        No products found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      <footer>
        InventoryPro | MERN Stack Inventory Management System
      </footer>
    </div>
  );
}

export default App;