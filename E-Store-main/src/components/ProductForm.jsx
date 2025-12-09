
import React from "react";

export default function ProductForm({ newProduct, setNewProduct, saveProduct, editProductId }) {
 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewProduct(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="product-form">
      <input
        name="product"
        placeholder="Product Name"
        value={newProduct.title || ""}
        onChange={handleChange}
      />
      <input
        name="categoryId"
        placeholder="Category ID"
        value={newProduct.categoryId || ""}
        onChange={handleChange}
      />
      <input
        name="stock"
        type="number"
        placeholder="Stock"
        value={newProduct.stock || ""}
        onChange={handleChange}
      />
      <input
        name="price"
        type="number"
        placeholder="Price"
        value={newProduct.price || ""}
        onChange={handleChange}
      />
      <input
        name="image"
        placeholder="Image URL"
        value={newProduct.image || ""}
        onChange={handleChange}
      />

      <button onClick={saveProduct} className="btn primary">
        {editProductId ? "Update Product" : "Add Product"}
      </button>
    </div>
  );
}
