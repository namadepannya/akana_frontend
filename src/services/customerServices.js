// src/services/customerService.js
export const getCustomers = async (token) => {
  const res = await fetch("http://localhost:3001/costumers", {
    headers: { "Authorization": `Bearer ${token}` }
  });
  if (!res.ok) throw new Error("Gagal mengambil data customer");
  return await res.json();
};

export const getCustomerById = async (token, id) => {
  const res = await fetch(`http://localhost:3001/costumers/${id}`, {
    headers: { "Authorization": `Bearer ${token}` }
  });
  if (!res.ok) throw new Error("Gagal mengambil data customer");
  return await res.json();
};

export const createCustomer = async (token, data) => {
  const res = await fetch("http://localhost:3001/costumers", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Gagal menambah customer");
  return await res.json();
};

export const updateCustomer = async (token, id, data) => {
  const res = await fetch(`http://localhost:3001/costumers/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Gagal mengupdate customer");
  return await res.json();
};

export const deleteCustomer = async (token, id) => {
  const res = await fetch(`http://localhost:3001/customers/${id}`, {
    method: "DELETE",
    headers: { "Authorization": `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Gagal menghapus customer");
  return await res.json();
};
