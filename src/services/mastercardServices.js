// src/services/mastercardServices.js
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3001";

// Ambil daftar Mastercards
export async function getMastercards(token, { page = 1, limit = 10, search = "" }) {
  const res = await fetch(
    `${API_BASE}/mastercards?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) throw new Error("Gagal memuat mastercards");
  return res.json();
}

// Ambil daftar Customers
export async function getCustomers(token, { page = 1, limit = 10, search = "" } = {}) {
  const res = await fetch(
    `${API_BASE}/costumers?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) throw new Error("Gagal memuat customers");
  return res.json();
}

// Ambil single customer by ID
export async function getCustomerById(token, id) {
  const res = await fetch(`${API_BASE}/costumers/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal memuat customer");
  return res.json();
}

// Tambah Customer
export async function createCustomer(token, payload) {
  const res = await fetch(`${API_BASE}/costumers`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal menambahkan customer");
  return res.json();
}

// Update Customer
export async function updateCustomer(token, id, payload) {
  const res = await fetch(`${API_BASE}/costumers/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal memperbarui customer");
  return res.json();
}

// Hapus Customer
export async function deleteCustomer(token, id) {
  const res = await fetch(`${API_BASE}/costumers/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal menghapus customer");
  return res.json();
}

// Ambil daftar Flutes
export async function getFlutes(token, { page = 1, limit = 10, search = "" } = {}) {
  const res = await fetch(
    `${API_BASE}/flutes?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) throw new Error("Gagal memuat flutes");
  return res.json();
}

// Ambil single flute by ID
export async function getFluteById(token, id) {
  const res = await fetch(`${API_BASE}/flutes/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal memuat flute");
  return res.json();
}

// Tambah Flute
export async function createFlute(token, payload) {
  const res = await fetch(`${API_BASE}/flutes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal menambahkan flute");
  return res.json();
}

// Update Flute
export async function updateFlute(token, id, payload) {
  const res = await fetch(`${API_BASE}/flutes/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal memperbarui flute");
  return res.json();
}

// Hapus Flute
export async function deleteFlute(token, id) {
  const res = await fetch(`${API_BASE}/flutes/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal menghapus flute");
  return res.json();
}

// Ambil daftar Paper Specs
export async function getPaperSpecs(token) {
  const res = await fetch(`${API_BASE}/paperspec`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal memuat paper specs");
  return res.json();
}

// Ambil single paper spec by ID
export async function getPaperSpecById(token, id) {
  const res = await fetch(`${API_BASE}/paperspec/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal memuat paper spec");
  return res.json();
}

// Tambah Paper Spec
export async function createPaperSpec(token, payload) {
  const res = await fetch(`${API_BASE}/paperspec`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal menambahkan paper spec");
  return res.json();
}

// Update Paper Spec
export async function updatePaperSpec(token, id, payload) {
  const res = await fetch(`${API_BASE}/paperspec/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal memperbarui paper spec");
  return res.json();
}

// Hapus Paper Spec
export async function deletePaperSpec(token, id) {
  const res = await fetch(`${API_BASE}/paperspec/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal menghapus paper spec");
  return res.json();
}

// Ambil daftar Type Boxes
export async function getTypeBoxes(token, { page = 1, limit = 10, search = "" } = {}) {
  const res = await fetch(
    `${API_BASE}/typebox?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) throw new Error("Gagal memuat type boxes");
  return res.json();
}

// Ambil single type box by ID
export async function getTypeBoxById(token, id) {
  const res = await fetch(`${API_BASE}/typebox/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal memuat type box");
  return res.json();
}

// Tambah Type Box
export async function createTypeBox(token, payload) {
  const res = await fetch(`${API_BASE}/typebox`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal menambahkan type box");
  return res.json();
}

// Update Type Box
export async function updateTypeBox(token, id, payload) {
  const res = await fetch(`${API_BASE}/typebox/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal memperbarui type box");
  return res.json();
}

// Hapus Type Box
export async function deleteTypeBox(token, id) {
  const res = await fetch(`${API_BASE}/typebox/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal menghapus type box");
  return res.json();
}

// Tambah Mastercard dengan fitur warna 1-4
export async function createMastercard(token, payload) {
  const res = await fetch(`${API_BASE}/mastercards`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal menambahkan mastercard");
  return res.json();
}

// Update Mastercard dengan fitur warna 1-4
export async function updateMastercard(token, id, payload) {
  const res = await fetch(`${API_BASE}/mastercards/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal memperbarui mastercard");
  return res.json();
}

// Hapus Mastercard
export async function deleteMastercard(token, id) {
  const res = await fetch(`${API_BASE}/mastercards/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal menghapus mastercard");  
  return res.json();
}

// Helper untuk mendapatkan options dropdown
export const JOINT_TYPE_OPTIONS = [
  { value: 'Glue', label: 'Glue' },
  { value: 'Stitch', label: 'Stitch' },
  { value: 'Lepas', label: 'Lepas' }
];

export const TYPE_PACKING_OPTIONS = [
  { value: 'Tali Rapia', label: 'Tali Rafia' },
  { value: 'Straping Band', label: 'Straping Band' },
  { value: 'Lepas/Tir', label: 'Lepas/Tir' }
];

export const WARNA_OPTIONS = [
  { value: 'Merah', label: 'Merah' },
  { value: 'Biru', label: 'Biru' },
  { value: 'Hijau', label: 'Hijau' },
  { value: 'Kuning', label: 'Kuning' },
  { value: 'Hitam', label: 'Hitam' },
  { value: 'Putih', label: 'Putih' },
  { value: 'Orange', label: 'Orange' },
  { value: 'Ungu', label: 'Ungu' },
  { value: 'Coklat', label: 'Coklat' },
  { value: 'Pink', label: 'Pink' }
];