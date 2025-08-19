// src/hooks/useFlutes.js
import { useState, useEffect } from "react";
import {
  getFlutes,
  createFlute,
  updateFlute,
  deleteFlute,
} from "../services/fluteServices";

export const useFlutes = (token) => {
  const [flutes, setFlutes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // ambil semua flute
  const fetchFlutes = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getFlutes(token);
      setFlutes(data);
    } catch (err) {
      setError(err.message || "Gagal fetch data Flute");
    } finally {
      setLoading(false);
    }
  };

  // tambah flute
  const addFlute = async (newFlute) => {
    try {
      await createFlute(token, newFlute);
      await fetchFlutes(); // refresh list
    } catch (err) {
      setError(err.message || "Gagal menambah Flute");
    }
  };

  // update flute
  const editFlute = async (id, updatedFlute) => {
    try {
      await updateFlute(token, id, updatedFlute);
      await fetchFlutes();
    } catch (err) {
      setError(err.message || "Gagal update Flute");
    }
  };

  // hapus flute
  const removeFlute = async (id) => {
    try {
      await deleteFlute(token, id);
      await fetchFlutes();
    } catch (err) {
      setError(err.message || "Gagal hapus Flute");
    }
  };

  useEffect(() => {
    if (token) fetchFlutes();
  }, [token]);

  return {
    flutes,
    loading,
    error,
    fetchFlutes,
    addFlute,
    editFlute,
    removeFlute,
  };
};
