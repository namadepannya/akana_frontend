// src/services/orderServices.js
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3001";

// Get all orders dengan pagination
export async function getOrders(token, { page = 1, limit = 10, search = "" }) {
  const res = await fetch(
    `${API_BASE}/orders?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) throw new Error("Gagal memuat orders");
  return res.json();
}

// Get single order by ID
export async function getOrderById(token, id) {
  const res = await fetch(`${API_BASE}/orders/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal memuat order");
  return res.json();
}

// Get next NO_PO untuk preview
export async function getNextNoPo(token) {
  const res = await fetch(`${API_BASE}/orders/next-po`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal mendapatkan NO_PO berikutnya");
  return res.json();
}

// Create new order
export async function createOrder(token, payload) {
  const res = await fetch(`${API_BASE}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || "Gagal menambahkan order");
  }
  return res.json();
}

// Get total count orders (untuk dashboard)
export async function getOrdersCount(token) {
  const res = await fetch(`${API_BASE}/orders/count`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal mendapatkan total orders");
  return res.json(); // Expected: { count: 123 }
}
export async function deleteOrder(token, id) {
  const res = await fetch(`${API_BASE}/orders/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal menghapus order");
  return res.json();
}

// Upload bukti penerimaan
export async function uploadBuktiPenerimaan(token, orderId, file) {
  const formData = new FormData();
  formData.append('bukti', file);

  const res = await fetch(`${API_BASE}/orders/${orderId}/upload-bukti`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!res.ok) throw new Error("Gagal upload bukti");
  return res.json();
}

// Get monthly statistics
export async function getMonthlyStats(token, year) {
  const res = await fetch(`${API_BASE}/orders/stats/monthly?year=${year}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal mendapatkan statistik bulanan");
  return res.json();
}

// Get yearly statistics
export async function getYearlyStats(token) {
  const res = await fetch(`${API_BASE}/orders/stats/yearly`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal mendapatkan statistik tahunan");
  return res.json();
}