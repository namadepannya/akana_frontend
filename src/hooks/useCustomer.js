// src/hooks/useCustomer.js
import { useState, useEffect, useCallback } from "react";
import { getCustomers, createCustomer, updateCustomer, deleteCustomer } from "../services/customerServices";

export const useCustomers = (navigate) => {
  const [customers, setCustomers] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, totalItems: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit] = useState(10);

  const token = localStorage.getItem("token");

  const fetchData = useCallback(async (p = page, l = limit, s = search) => {
    if (!token) {
      navigate("/");
      return;
    }
    setLoading(true);
    try {
      const resp = await getCustomers(token, p, l, s);
      setCustomers(resp.data || []);
      setPagination(resp.pagination || { page: p, limit: l, totalItems: (resp.data || []).length, totalPages: 1 });
    } catch (err) {
      console.error("fetch customers error:", err);
    } finally {
      setLoading(false);
    }
  }, [token, navigate, page, limit, search]);

  useEffect(() => {
    fetchData(page, limit, search);
  }, [fetchData, page, limit, search]);

  const addCustomer = async (customer) => {
    await createCustomer(token, customer);
    fetchData(page, limit, search);
  };

  const editCustomer = async (id, updatedCustomer) => {
    await updateCustomer(token, id, updatedCustomer);
    fetchData(page, limit, search);
  };

  const removeCustomer = async (id) => {
    await deleteCustomer(token, id);
    fetchData(page, limit, search);
  };

  return {
    customers,
    loading,
    pagination,
    search,
    setSearch,
    page,
    setPage,
    addCustomer,
    editCustomer,
    removeCustomer
  };
};
