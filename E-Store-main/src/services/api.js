


import axios from "axios";

const API_URL = "http://localhost:4000"; 

export const getProducts = async () => (await axios.get(`${API_URL}/products`)).data;
export const getCategories = async () => (await axios.get(`${API_URL}/categories`)).data;


export async function updateOrderStatus(id, status) {
  const res = await fetch(`http://localhost:4000/orders/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  const data = await res.json();
  return data; 
}


export const addOrder = async (orderData) => {
  return axios.post(`${API_URL}/orders`, orderData);
};
export const fetchOrdersByUser = async (userId) => {
  const res = await axios.get(`${API_URL}/orders?userId=${userId}`);
  return res.data;
};

export const getProductById = async (id) => (await axios.get(`${API_URL}/products/${id}`)).data;


export const fetchProducts = async () => {
  const response = await fetch(`${BASE_URL}/products`);
  return response.json();
};

export const fetchCategories = async () => {
  const response = await fetch(`${BASE_URL}/categories`);
  return response.json();
};


const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

export const addToWishlist = async (userEmail, product) => {
  
  const res = await fetch(`${API_BASE}/wishlist?userEmail=${userEmail}&productId=${product.id}`);
  const existing = await res.json();

  if (existing.length > 0) {
    alert("This item is already in your wishlist!");
    return;
  }

  
  const newItem = {
    id: Date.now(),
    userEmail,
    productId: product.id,
    productName: product.name,
    price: product.price,
    image: product.image,
    category: product.category,
  };

  await fetch(`${API_BASE}/wishlist`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newItem),
  });

  alert(`${product.name} added to wishlist!`);
};
