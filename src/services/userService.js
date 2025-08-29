// services/userService.js
export const getUsers = async (token, page = 1, limit = 10, search = "") => {
  const response = await fetch(
    `http://localhost:3001/users?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}`,
    {
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) throw new Error("Gagal mengambil data Users");

  const data = await response.json();
  console.log("API getUsers response:", data);

  // 🔹 Samakan format dengan typeBoxService
  return {
    items: data.data || [],             // array user
    pagination: data.pagination || {    // info pagination dari API
      currentPage: 1,
      totalPages: 1,
      totalItems: data.data ? data.data.length : 0,
    },
  };
};

export const createUser = async (token, newUser) => {
  const response = await fetch("http://localhost:3001/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(newUser),
  });

  if (!response.ok) throw new Error("Gagal menambah User");
  return await response.json();
};

export const updateUser = async (token, id, updatedUser) => {
  const response = await fetch(`http://localhost:3001/users/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(updatedUser),
  });

  if (!response.ok) throw new Error("Gagal update User");
  return await response.json();
};

export const deleteUser = async (token, id) => {
  const response = await fetch(`http://localhost:3001/users/${id}`, {
    method: "DELETE",
    headers: {
      "Authorization": `Bearer ${token}`,
    },
  });

  if (!response.ok) throw new Error("Gagal hapus User");
  return await response.json();
};
