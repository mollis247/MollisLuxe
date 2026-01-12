import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({
    productName: "",
    productPrice: "",
    productImage: ""
  });
  const [editingProduct, setEditingProduct] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [activeTab, setActiveTab] = useState("products");
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.isAdmin;

  // Fetch orders (admin only)
  useEffect(() => {
    if (!token || !isAdmin) return;

    axios
      .get("https://backend-sqn8.onrender.com/api/v1/orders", {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then((res) => setOrders(res.data))
      .catch(console.log);
  }, [token, isAdmin]);

  // Fetch products
  useEffect(() => {
    axios
      .get("https://backend-sqn8.onrender.com/api/v1/products")
      .then((res) => setProducts(res.data.products || []))
      .catch(console.log);
  }, []);

  // Handle image file selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        if (editingProduct) {
          setEditingProduct({ ...editingProduct, productImage: reader.result });
        } else {
          setNewProduct({ ...newProduct, productImage: reader.result });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Add new product
  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!isAdmin) {
      alert("Only admins can add products");
      return;
    }
    
    try {
      await axios.post(
        "https://backend-sqn8.onrender.com/api/v1/addProduct",
        newProduct,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Product added!");
      setNewProduct({ productName: "", productPrice: "", productImage: "" });
      setImagePreview("");
      
      // Refresh products
      const res = await axios.get("https://backend-sqn8.onrender.com/api/v1/products");
      setProducts(res.data.products || []);
      setActiveTab("products");
    } catch (error) {
      alert("Failed to add product: " + (error.response?.data?.message || error.message));
      console.log(error);
    }
  };

  // Delete product
  const handleDeleteProduct = async (productId) => {
    if (!isAdmin || !window.confirm("Delete this product?")) return;
    
    try {
      await axios.delete(`https://backend-sqn8.onrender.com/api/v1/products/${productId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      // Remove from frontend state
      setProducts(products.filter(p => p._id !== productId));
      alert("Product deleted successfully!");
    } catch (error) {
      alert("Failed to delete product");
      console.log(error);
    }
  };

  // Start editing product
  const handleEditProduct = (product) => {
    if (!isAdmin) return;
    setEditingProduct(product);
    setImagePreview(product.productImage);
    setActiveTab("edit");
  };

  // Update product
  const handleUpdateProduct = async (e) => {
    e.preventDefault();
    if (!isAdmin || !editingProduct) return;
    
    try {
      await axios.put(
        `https://backend-sqn8.onrender.com/api/v1/products/${editingProduct._id}`,
        editingProduct,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      // Update in frontend state
      setProducts(products.map(p => 
        p._id === editingProduct._id ? editingProduct : p
      ));
      setEditingProduct(null);
      setImagePreview("");
      setActiveTab("products");
      alert("Product updated successfully!");
    } catch (error) {
      alert("Failed to update product");
      console.log(error);
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="fw-bold mb-4">
        {isAdmin ? "🔐 MOLLIS-LUXE Admin Dashboard" : "MOLLIS-LUXE Products"}
      </h2>

      {/* Tabs - Only show admin tabs to admins */}
      {isAdmin && (
        <ul className="nav nav-tabs">
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "orders" ? "active" : ""}`}
              onClick={() => setActiveTab("orders")}
            >
              📦 Orders
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "products" ? "active" : ""}`}
              onClick={() => setActiveTab("products")}
            >
              👕 Products
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "add" ? "active" : ""}`}
              onClick={() => setActiveTab("add")}
            >
              ➕ Add Product
            </button>
          </li>
        </ul>
      )}

      {/* Orders Tab (Admin Only) */}
      {isAdmin && activeTab === "orders" && (
        <div className="mt-4">
          <h4>Recent Orders ({orders.length})</h4>
          {orders.length === 0 ? (
            <p className="text-muted">No orders yet.</p>
          ) : (
            orders.map((order) => (
              <div key={order._id} className="card p-3 my-3 shadow-sm">
                <h5>{order.fullname}</h5>
                <p className="mb-1">{order.email}</p>
                <p className="fw-bold">Total: ${order.total}</p>
                <div className="mt-2">
                  {order.cart.map((p) => (
                    <div key={p._id} className="d-flex justify-content-between">
                      <span>{p.productName}</span>
                      <span>× {p.qty}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Products Tab (Everyone sees products, but only admins see buttons) */}
      {(activeTab === "products" || !isAdmin) && (
        <div className="mt-4">
          <h4>{isAdmin ? "👕 All Products" : "Our Collection"} ({products.length})</h4>
          <div className="row">
            {products.map((p) => (
              <div key={p._id} className="col-md-3 mb-4">
                <div className="card h-100">
                  <img 
                    src={p.productImage} 
                    className="card-img-top" 
                    alt={p.productName}
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                  <div className="card-body">
                    <h6 className="card-title">{p.productName}</h6>
                    <p className="fw-bold">${p.productPrice}</p>
                    
                    {/* Admin-only buttons */}
                    {isAdmin && (
                      <div className="d-flex gap-2 mt-3">
                        <button
                          className="btn btn-warning btn-sm flex-grow-1"
                          onClick={() => handleEditProduct(p)}
                        >
                          ✏️ Edit
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDeleteProduct(p._id)}
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Product Tab (Admin Only) */}
      {isAdmin && activeTab === "add" && (
        <div className="mt-4">
          <h4>➕ Add New Product</h4>
          <form onSubmit={handleAddProduct} className="mt-3">
            <div className="mb-3">
              <label>Product Name</label>
              <input
                type="text"
                className="form-control"
                value={newProduct.productName}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, productName: e.target.value })
                }
                required
              />
            </div>

            <div className="mb-3">
              <label>Price ($)</label>
              <input
                type="number"
                className="form-control"
                step="0.01"
                value={newProduct.productPrice}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, productPrice: e.target.value })
                }
                required
              />
            </div>

            <div className="mb-3">
              <label>Product Image</label>
              <input
                type="file"
                className="form-control"
                accept="image/*"
                onChange={handleImageChange}
                required
              />
              {imagePreview && (
                <div className="mt-2">
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    style={{ width: "100px", height: "100px", objectFit: "cover" }}
                    className="border rounded"
                  />
                  <small className="d-block mt-1 text-muted">
                    Image will be uploaded to Cloudinary
                  </small>
                </div>
              )}
            </div>

            <button type="submit" className="btn btn-dark">
              Add Product
            </button>
          </form>
        </div>
      )}

      {/* Edit Product Tab (Admin Only) */}
      {isAdmin && activeTab === "edit" && editingProduct && (
        <div className="mt-4">
          <h4>✏️ Edit Product</h4>
          <form onSubmit={handleUpdateProduct} className="mt-3">
            <div className="mb-3">
              <label>Product Name</label>
              <input
                type="text"
                className="form-control"
                value={editingProduct.productName}
                onChange={(e) =>
                  setEditingProduct({ ...editingProduct, productName: e.target.value })
                }
                required
              />
            </div>

            <div className="mb-3">
              <label>Price ($)</label>
              <input
                type="number"
                className="form-control"
                step="0.01"
                value={editingProduct.productPrice}
                onChange={(e) =>
                  setEditingProduct({ ...editingProduct, productPrice: e.target.value })
                }
                required
              />
            </div>

            <div className="mb-3">
              <label>Product Image</label>
              <input
                type="file"
                className="form-control"
                accept="image/*"
                onChange={handleImageChange}
              />
              {imagePreview && (
                <div className="mt-2">
                  <p>Current Image:</p>
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    style={{ width: "100px", height: "100px", objectFit: "cover" }}
                    className="border rounded"
                  />
                  <small className="d-block mt-1 text-muted">
                    Select new file to change image, leave empty to keep current
                  </small>
                </div>
              )}
            </div>

            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-warning">
                Update Product
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setEditingProduct(null);
                  setImagePreview("");
                  setActiveTab("products");
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;