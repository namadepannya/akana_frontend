// services/userService.js
const API_BASE = "http://localhost:3001";

export const getUsers = async (token, page = 1, limit = 10, search = "") => {
  const url = `${API_BASE}/users?page=${page}&limit=${limit}${search ? `&search=${encodeURIComponent(search)}` : ''}`;
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => 'Gagal mengambil data Users');
    throw new Error(errText || "Gagal mengambil data Users");
  }

  const data = await response.json();
  // expecting backend: { success: true, data: [..], pagination: {...} }
  return {
    items: data.data || [],
    pagination: data.pagination || { currentPage: 1, totalPages: 1, totalItems: (data.data||[]).length },
  };
};

export const createUser = async (token, newUser) => {
  console.log("Creating user with data:", newUser); // Debug log
  
  const response = await fetch(`${API_BASE}/users`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(newUser),
  });

  const responseData = await response.json();
  console.log("Create user response:", responseData); // Debug log

  if (!response.ok) {
    throw new Error(responseData.message || "Gagal menambah User");
  }
  
  return responseData;
};

export const updateUser = async (token, id, updatedUser) => {
  console.log("Updating user with data:", updatedUser); // Debug log
  
  const response = await fetch(`${API_BASE}/users/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(updatedUser),
  });

  const responseData = await response.json();
  console.log("Update user response:", responseData); // Debug log

  if (!response.ok) {
    throw new Error(responseData.message || "Gagal update User");
  }
  
  return responseData;
};

export const deleteUser = async (token, id) => {
  const response = await fetch(`${API_BASE}/users/${id}`, {
    method: "DELETE",
    headers: {
      "Authorization": `Bearer ${token}`,
    },
  });

  const responseData = await response.json();
  console.log("Delete user response:", responseData); // Debug log

  if (!response.ok) {
    throw new Error(responseData.message || "Gagal hapus User");
  }
  
  return responseData;
};