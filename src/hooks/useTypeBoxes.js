import { useState, useEffect, useCallback } from "react";
import {
  getTypeBoxes,
  createTypeBox,
  updateTypeBox,
  deleteTypeBox,
} from "../services/typeBoxService";

export const useTypeBoxes = (navigate) => {
  const [typeBoxes, setTypeBoxes] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
  });
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  // 🔹 Fetch data dengan pagination + search
  const fetchBoxes = useCallback(
    async (page = 1, limit = 2, search = "") => {
      if (!token) {
        navigate("/");
        return;
      }
      setLoading(true);
      try {
        const response = await getTypeBoxes(token, page, limit, search);
        console.log("Fetched type boxes:", response);
        setTypeBoxes(response.items || []);
        setPagination(response.pagination || {
          currentPage: 1,
          totalPages: 1,
          totalItems: 0,
        });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    },
    [navigate, token]
  );

  // CRUD
  const addBox = async (newBox, callback) => {
    await createTypeBox(token, newBox);
    if (callback) callback();
  };

  const editBox = async (id, updatedBox, callback) => {
    await updateTypeBox(token, id, updatedBox);
    if (callback) callback();
  };

  const removeBox = async (id, callback) => {
    await deleteTypeBox(token, id);
    if (callback) callback();
  };

  return {
    typeBoxes,
    pagination,
    loading,
    fetchBoxes,
    addBox,
    editBox,
    removeBox,
  };
};
