// src/services/partisiPanjangServices.js
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3001";

export async function getPartisiPanjangByNomc(token, nomc) {
  const res = await fetch(`${API_BASE}/api/partisi_panjang/mastercard/${nomc}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal memuat partisi panjang");
  return res.json();
}

export async function createPartisiPanjang(token, nomc, payload) {
  const res = await fetch(`${API_BASE}/api/partisi_panjang/mastercard/${nomc}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal menambahkan partisi panjang");
  return res.json();
}

export async function updatePartisiPanjang(token, idPartisiPanjang, payload) {
  const res = await fetch(`${API_BASE}/api/partisi_panjang/${idPartisiPanjang}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal memperbarui partisi panjang");
  return res.json();
}

export async function deletePartisiPanjang(token, idPartisiPanjang) {
  const res = await fetch(`${API_BASE}/api/partisi_panjang/${idPartisiPanjang}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal menghapus partisi panjang");
  return res.json();
}