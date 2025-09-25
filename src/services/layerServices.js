// src/services/layerServices.js
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3001";

export async function getLayersByNomc(token, nomc) {
  const res = await fetch(`${API_BASE}/api/layers/mastercard/${nomc}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal memuat layers");
  return res.json();
}

export async function createLayer(token, nomc, payload) {
  const res = await fetch(`${API_BASE}/api/layers/mastercard/${nomc}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal menambahkan layer");
  return res.json();
}

export async function updateLayer(token, idLayer, payload) {
  const res = await fetch(`${API_BASE}/api/layers/${idLayer}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal memperbarui layer");
  return res.json();
}

export async function deleteLayer(token, idLayer) {
  const res = await fetch(`${API_BASE}/api/layers/${idLayer}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal menghapus layer");
  return res.json();
}