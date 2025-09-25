// src/services/partisiLebarServices.js
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3001";

export async function getPartisiLebarByNomc(token, nomc) {
  const res = await fetch(`${API_BASE}/api/partisi_lebar/mastercard/${nomc}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal memuat partisi lebar");
  return res.json();
}

export async function createPartisiLebar(token, nomc, payload) {
  const res = await fetch(`${API_BASE}/api/partisi_lebar/mastercard/${nomc}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal menambahkan partisi lebar");
  return res.json();
}

export async function updatePartisiLebar(token, idPartisiLebar, payload) {
  const res = await fetch(`${API_BASE}/api/partisi_lebar/${idPartisiLebar}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal memperbarui partisi lebar");
  return res.json();
}

export async function deletePartisiLebar(token, idPartisiLebar) {
  const res = await fetch(`${API_BASE}/api/partisi_lebar/${idPartisiLebar}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal menghapus partisi lebar");
  return res.json();
}