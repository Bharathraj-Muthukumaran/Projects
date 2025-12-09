
import React, { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { updateOrderStatus } from "../services/api";
import "../App.css";

export default function AdminPanel() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [newProduct, setNewProduct] = useState({
    title: "",
    categoryId: "",
    stock: "",
    price: "",
    image: "",
  });
  const [editProductId, setEditProductId] = useState(null);

  const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";

  
  useEffect(() => {
    if (!user || user.role !== "admin") return;

    fetch(`${API_BASE}/users`).then((res) => res.json()).then(setUsers);
    fetch(`${API_BASE}/products`).then((res) => res.json()).then(setProducts);
    fetch(`${API_BASE}/orders`).then((res) => res.json()).then(setOrders);
  }, [user]);

  
  const saveProduct = async () => {
    const { title, categoryId, stock, price, image } = newProduct;
    if (!title || !categoryId || !stock || !price)
      return alert("All fields are required");

    if (editProductId) {
     
      await fetch(`${API_BASE}/products/${editProductId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProduct),
      });
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editProductId ? { ...newProduct, id: editProductId } : p
        )
      );
      setEditProductId(null);
    } else {
      
      const res = await fetch(`${API_BASE}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...newProduct, id: Date.now() }),
      });
      const saved = await res.json();
      setProducts([...products, saved]);
    }

    
    setNewProduct({
      title: "",
      categoryId: "",
      stock: "",
      price: "",
      image: "",
    });
  };

  
  const editProduct = (p) => {
    setEditProductId(p.id);
    setNewProduct({
      title: p.title || "",
      categoryId: p.categoryId || "",
      stock: p.stock || "",
      price: p.price || "",
      image: p.image || "",
    });
  };

 
  const deleteProduct = async (id) => {
    await fetch(`${API_BASE}/products/${id}`, { method: "DELETE" });
    setProducts(products.filter((p) => p.id !== id));
  };

  
  const changeStatus = async (id, status) => {
  const updated = await updateOrderStatus(id, status);
  setOrders((prev) =>
    prev.map((o) =>
      o.id === id
        ? { ...o, status: updated.status || status }
        : o
    )
  );
};

  return (
    <div className="admin-container">
      <h2>Admin Panel</h2>

      
      <section>
        <h3>All Users</h3>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Email</th>
              <th>Role</th>
              <th>Addresses</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>
                  {u.addresses?.map((a) => (
                    <div key={a.id}>
                      {a.label}: {a.address}
                    </div>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      
      <section>
        <h3>Products</h3>
        <div className="product-form">
          <input
            placeholder="Product Title"
            value={newProduct.title}
            onChange={(e) =>
              setNewProduct({ ...newProduct, title: e.target.value })
            }
          />
          <input
            placeholder="Category ID"
            value={newProduct.categoryId}
            onChange={(e) =>
              setNewProduct({ ...newProduct, categoryId: e.target.value })
            }
          />
          <input
            placeholder="Stock"
            value={newProduct.stock}
            onChange={(e) =>
              setNewProduct({ ...newProduct, stock: e.target.value })
            }
          />
          <input
            placeholder="Price"
            type="number"
            value={newProduct.price}
            onChange={(e) =>
              setNewProduct({ ...newProduct, price: e.target.value })
            }
          />
          <input
            placeholder="Image URL"
            value={newProduct.image}
            onChange={(e) =>
              setNewProduct({ ...newProduct, image: e.target.value })
            }
          />

          <button onClick={saveProduct} className="btn primary">
            {editProductId ? "Update Product" : "Add Product"}
          </button>
        </div>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category ID</th>
              <th>Stock</th>
              <th>Price</th>
              <th>Image</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.title}</td>
                <td>{p.categoryId}</td>
                <td>{p.stock}</td>
                <td>{p.price}</td>
                <td>
                  {p.image && (
                    <img src={p.image} alt={p.title} style={{ width: 50 }} />
                  )}
                </td>
                <td>
                  <button onClick={() => editProduct(p)} className="btn">
                    Edit
                  </button>
                  <button
                    onClick={() => deleteProduct(p.id)}
                    className="btn danger"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      
      <section>
        <h3>Orders</h3>
        {orders.map((o) => (
          <div key={o.id} className="order">
            <div>
              #{o.id} - {o.userEmail || o.email} - {o.createdAt}
            </div>
            <div>
              {console.log("Order status:", o.status)}
              Current: {typeof o.status === "object" ? o.status?.status : o.status || "Pending"}
            </div>

            <div className="status-controls">
              <button
                onClick={() => changeStatus(o.id, "On Process")}
                className="btn"
              >
                On Process
              </button>
              <button
                onClick={() => changeStatus(o.id, "Shipped")}
                className="btn"
              >
                Shipped
              </button>
              <button
                onClick={() => changeStatus(o.id, "Delivered")}
                className="btn"
              >
                Delivered
              </button>
            </div>
            <div>
              Products Details:
              {o.items?.map((item) => (
                <div key={item.id}>
                  {item.title}, {item.price}
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
