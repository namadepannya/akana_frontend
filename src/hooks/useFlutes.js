// src/hooks/useFlutes.js
import { useState } from "react";
import {
  getFlutes,
  createFlute,
  updateFlute,
  deleteFlute,
} from "../services/fluteServices";

export const useFlutes = (token) => {
  const [flutes, setFlutes] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // ambil semua flute (dengan pagination & search)
  const fetchFlutes = async (page = 1, limit = 10, search = "") => {
    try {
      setLoading(true);
      setError(null);

      const data = await getFlutes(token, page, limit, search);

      // asumsi backend return: { items, currentPage, totalPages, totalItems }
      setFlutes(data.items || []);
      setPagination({
        currentPage: data.currentPage || 1,
        totalPages: data.totalPages || 1,
        totalItems: data.totalItems || 0,
      });
    } catch (err) {
      setError(err.message || "Gagal fetch data Flute");
    } finally {
      setLoading(false);
    }
  };

  // tambah flute
  const addFlute = async (newFlute, cb) => {
    try {
      await createFlute(token, newFlute);
      if (cb) cb(); // callback untuk refresh
    } catch (err) {
      setError(err.message || "Gagal menambah Flute");
    }
  };

  // update flute
  const editFlute = async (id, updatedFlute, cb) => {
    try {
      await updateFlute(token, id, updatedFlute);
      if (cb) cb();
    } catch (err) {
      setError(err.message || "Gagal update Flute");
    }
  };

  // hapus flute
  const removeFlute = async (id, cb) => {
    try {
      await deleteFlute(token, id);
      if (cb) cb();
    } catch (err) {
      setError(err.message || "Gagal hapus Flute");
    }
  };

  return {
    flutes,
    pagination,
    loading,
    error,
    fetchFlutes,
    addFlute,
    editFlute,
    removeFlute,
  };
};
