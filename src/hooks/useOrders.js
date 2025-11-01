// src/hooks/useOrders.js
import { useState, useCallback } from "react";
import { getOrders, deleteOrder } from "../services/orderServices";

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

  const fetchOrders = useCallback(
    async (params = {}) => {
      const currentPage = params.page || page;
      const currentLimit = params.limit || limit;
      const currentSearch = params.search !== undefined ? params.search : search;

      try {
        setLoading(true);
        setError(null);
        
        const response = await getOrders(token, {
          page: currentPage,
          limit: currentLimit,
          search: currentSearch,
        });

        setOrders(response.items || []);
        setPagination({
          currentPage: response.currentPage || 1,
          totalPages: response.totalPages || 1,
          totalItems: response.totalItems || 0,
        });
      } catch (err) {
        console.error("Error fetching orders:", err);
        setError(err.message);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    },
    [token, page, limit, search]
  );

  const removeOrder = useCallback(
    async (id) => {
      try {
        await deleteOrder(token, id);
        // Refresh data setelah delete
        await fetchOrders({ page, limit, search });
      } catch (err) {
        console.error("Error deleting order:", err);
        throw err;
      }
    },
    [token, fetchOrders, page, limit, search]
  );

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
    removeOrder,
  };
}