// src/hooks/useOrders.js
import { useState, useCallback } from "react"; 
import {
  getOrders,
  createOrder,
  deleteOrder,
} from "../services/orderServices";

export function useOrders(token, initialPage = 1, initialLimit = 10) {
  const [orders, setOrders] = useState([]);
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

  const fetchOrders = useCallback(async ({ page, limit, search }) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getOrders(token, { page, limit, search });
      setOrders(data.items || []);
      setPagination({
        currentPage: data.currentPage || 1,
        totalPages: data.totalPages || 1,
        totalItems: data.totalItems || 0,
      });
    } catch (err) {
      setError(err.message || "Gagal memuat data orders");
    } finally {
      setLoading(false);
    }
  }, [token]);

  const addOrder = useCallback(async (payload, cb) => {
    try {
      await createOrder(token, payload);
      if (cb) cb();
    } catch (err) {
      setError(err.message || "Gagal menambahkan order");
      throw err;
    }
  }, [token]);

  // ❌ NO UPDATE - Order tidak bisa diubah

  const removeOrder = useCallback(async (id, cb) => {
    try {
      await deleteOrder(token, id);
      if (cb) cb();
    } catch (err) {
      setError(err.message || "Gagal menghapus order");
      throw err;
    }
  }, [token]);

  return {
    orders,
    loading,
    error,
    pagination,
    page,
    limit,
    search,
    setPage,
    setSearch,
    fetchOrders,
    addOrder,
    removeOrder,
  };
}