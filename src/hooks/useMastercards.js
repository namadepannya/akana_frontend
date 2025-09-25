// src/hooks/useMastercards.js
import { useState, useCallback } from "react"; 
import {
  getMastercards,
  createMastercard,
  updateMastercard,
  deleteMastercard,
} from "../services/mastercardServices";

export function useMastercards(token, initialPage = 1, initialLimit = 10) {
  const [mastercards, setMastercards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [page, setPage] = useState(initialPage);
  const [limit] = useState(initialLimit);
  const [search, setSearch] = useState("");

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
  });

  const fetchMastercards = useCallback(async ({ page, limit, search }) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getMastercards(token, { page, limit, search });
      setMastercards(data.items || []);
      setPagination({
        currentPage: data.currentPage || 1,
        totalPages: data.totalPages || 1,
        totalItems: data.totalItems || 0,
      });
    } catch (err) {
      setError(err.message || "Gagal memuat data mastercards");
    } finally {
      setLoading(false);
    }
  }, [token, limit]);

  const addMastercard = useCallback(async (payload, cb) => {
    try {
      await createMastercard(token, payload);
      if (cb) cb();
    } catch (err) {
      setError(err.message || "Gagal menambahkan mastercard");
      throw err;
    }
  }, [token]);

  const editMastercard = useCallback(async (id, payload, cb) => {
    try {
      await updateMastercard(token, id, payload);
      if (cb) cb();
    } catch (err) {
      setError(err.message || "Gagal memperbarui mastercard");
      throw err;
    }
  } , [token]);

  const removeMastercard = useCallback(async (id, cb) => {
    try {
      await deleteMastercard(token, id);
      if (cb) cb();
    } catch (err) {
      setError(err.message || "Gagal menghapus mastercard");
      throw err;
    }
  } , [token]);

  return {
    mastercards,
    loading,
    error,
    pagination,
    page,
    limit,
    search,
    setPage,
    setSearch,
    fetchMastercards,
    addMastercard,
    editMastercard,
    removeMastercard,
  };
}
