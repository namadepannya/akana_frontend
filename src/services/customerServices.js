// src/services/customerServices.js
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3001";

export const getCustomers = async (token, page = 1, limit = 10, search = "") => {
  const url = `${API_BASE}/costumers?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}`;
  const res = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { "Authorization": `Bearer ${token}` } : {})
    }
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Gagal mengambil data customer (${res.status}): ${text}`);
  }
  const json = await res.json();
  // normalisasi: pastikan ada { data, pagination }
  return {
    data: json.data || [],
    pagination: json.pagination || { page, limit, totalItems: (json.data || []).length, totalPages: 1 }
  };
};

export const getCustomerById = async (token, id) => {
  const res = await fetch(`${API_BASE}/costumers/${id}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { "Authorization": `Bearer ${token}` } : {})
    }
  });
  if (!res.ok) throw new Error("Gagal mengambil customer");
  return await res.json();
};

export const createCustomer = async (token, payload) => {
  const res = await fetch(`${API_BASE}/costumers`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { "Authorization": `Bearer ${token}` } : {})
    },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error("Gagal membuat customer");
  return await res.json();
};

export const updateCustomer = async (token, id, payload) => {
  const res = await fetch(`${API_BASE}/costumers/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { "Authorization": `Bearer ${token}` } : {})
    },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error("Gagal mengupdate customer");
  return await res.json();
};

export const deleteCustomer = async (token, id) => {
  const res = await fetch(`${API_BASE}/costumers/${id}`, {
    method: "DELETE",
    headers: {
      ...(token ? { "Authorization": `Bearer ${token}` } : {})
    }
  });
  if (!res.ok) throw new Error("Gagal menghapus customer");
  return await res.json();
};
