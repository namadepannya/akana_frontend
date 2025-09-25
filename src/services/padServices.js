// src/services/padServices.js
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3001";

export async function getPadsByNomc(token, nomc) {
  const res = await fetch(`${API_BASE}/api/pads/mastercard/${nomc}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal memuat pads");
  return res.json();
}

export async function createPad(token, nomc, payload) {
  const res = await fetch(`${API_BASE}/api/pads/mastercard/${nomc}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal menambahkan pad");
  return res.json();
}

export async function updatePad(token, idPad, payload) {
  const res = await fetch(`${API_BASE}/api/pads/${idPad}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal memperbarui pad");
  return res.json();
}

export async function deletePad(token, idPad) {
  const res = await fetch(`${API_BASE}/api/pads/${idPad}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal menghapus pad");
  return res.json();
}