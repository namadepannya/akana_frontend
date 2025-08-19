// src/services/flutesService.js

export const getFlutes = async (token) => {
  const response = await fetch("http://localhost:3001/flutes", {
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
  });

  if (!response.ok) throw new Error("Gagal mengambil data Flute");
  const data = await response.json();
  return data.data; // asumsi backend return { data: [...] }
};

export const getFluteById = async (token, id) => {
  const response = await fetch(`http://localhost:3001/flutes/${id}`, {
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
  });

  if (!response.ok) throw new Error("Gagal mengambil detail Flute");
  return await response.json();
};

export const createFlute = async (token, newFlute) => {
  const response = await fetch("http://localhost:3001/flutes", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(newFlute),
  });

  if (!response.ok) throw new Error("Gagal menambah Flute");
  return await response.json();
};

export const updateFlute = async (token, id, updatedFlute) => {
  const response = await fetch(`http://localhost:3001/flutes/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(updatedFlute),
  });

  if (!response.ok) throw new Error("Gagal update Flute");
  return await response.json();
};

export const deleteFlute = async (token, id) => {
  const response = await fetch(`http://localhost:3001/flutes/${id}`, {
    method: "DELETE",
    headers: {
      "Authorization": `Bearer ${token}`,
    },
  });

  if (!response.ok) throw new Error("Gagal hapus Flute");
  return await response.json();
};
