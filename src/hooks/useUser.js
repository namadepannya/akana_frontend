// hooks/useUsers.js
import { useState, useCallback } from "react";
import { getUsers, createUser, updateUser, deleteUser } from "../services/userService";

export const useUsers = (navigate) => {
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
  });
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  // 🔹 Fetch dengan pagination + search
  const fetchUsers = useCallback(
    async (page = 1, limit = 10, search = "") => {
      if (!token) {
        navigate("/");
        return;
      }
      setLoading(true);
      try {
        const response = await getUsers(token, page, limit, search);
        console.log("Fetched users:", response);

        // 🔹 Sama kayak useTypeBoxes → pakai response.items & response.pagination
        setUsers(response.items || []);
        setPagination(
          response.pagination || { currentPage: 1, totalPages: 1, totalItems: 0 }
        );
      } catch (error) {
        console.error("Error fetching users:", error);
        alert("Gagal mengambil data user: " + error.message);
      } finally {
        setLoading(false);
      }
    },
    [navigate, token]
  );

  // CRUD
  const addUser = async (newUser, callback) => {
    try {
      console.log("Adding user:", newUser);
      const result = await createUser(token, newUser);
      console.log("User added successfully:", result);
      if (callback) callback();
      return result;
    } catch (error) {
      console.error("Error adding user:", error);
      throw error; // Re-throw untuk ditangani di component
    }
  };

  const editUser = async (id, updatedUser, callback) => {
    try {
      console.log("Editing user:", id, updatedUser);
      const result = await updateUser(token, id, updatedUser);
      console.log("User updated successfully:", result);
      if (callback) callback();
      return result;
    } catch (error) {
      console.error("Error editing user:", error);
      throw error; // Re-throw untuk ditangani di component
    }
  };

  const removeUser = async (id, callback) => {
    try {
      console.log("Removing user:", id);
      const result = await deleteUser(token, id);
      console.log("User deleted successfully:", result);
      if (callback) callback();
      return result;
    } catch (error) {
      console.error("Error removing user:", error);
      throw error; // Re-throw untuk ditangani di component
    }
  };

  return {
    users,
    pagination,
    loading,
    fetchUsers,
    addUser,
    editUser,
    removeUser,
  };
};