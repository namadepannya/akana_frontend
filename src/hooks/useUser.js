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
        console.error(error);
      } finally {
        setLoading(false);
      }
    },
    [navigate, token]
  );

  // CRUD
  const addUser = async (newUser, callback) => {
    await createUser(token, newUser);
    if (callback) callback();
  };

  const editUser = async (id, updatedUser, callback) => {
    await updateUser(token, id, updatedUser);
    if (callback) callback();
  };

  const removeUser = async (id, callback) => {
    await deleteUser(token, id);
    if (callback) callback();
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
