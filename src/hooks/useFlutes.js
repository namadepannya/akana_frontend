// src/hooks/useFlutes.js
import { useState, useEffect, useCallback } from "react";
import {
  getFlutes,
  createFlute,
  updateFlute,
  deleteFlute,
} from "../services/fluteServices";

export const useFlutes = (token, initialPage = 1, initialLimit = 10) => {
  const [flutes, setFlutes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [search, setSearch] = useState("");

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
  });

  const fetchFlutes = useCallback(async (opts = {}) => {
    if (!token) return;
    const usePage = opts.page ?? page;
    const useLimit = opts.limit ?? limit;
    const useSearch = opts.search ?? search;

    try {
      setLoading(true);
      setError(null);
      const res = await getFlutes(token, usePage, useLimit, useSearch);
      setFlutes(res.items || []);
      setPagination({
        currentPage: res.currentPage,
        totalPages: res.totalPages,
        totalItems: res.totalItems,
      });
      // update local page/limit/search if caller passed them
      if (opts.page !== undefined) setPage(usePage);
      if (opts.limit !== undefined) setLimit(useLimit);
      if (opts.search !== undefined) setSearch(useSearch);
    } catch (err) {
      setError(err.message || "Gagal fetch data Flute");
    } finally {
      setLoading(false);
    }
  }, [token, page, limit, search]);

  const addFlute = async (newFlute) => {
    try {
      setLoading(true);
      await createFlute(token, newFlute);
      await fetchFlutes({ page }); // refresh current page
    } catch (err) {
      setError(err.message || "Gagal menambah Flute");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const editFlute = async (id, updatedFlute) => {
    try {
      setLoading(true);
      await updateFlute(token, id, updatedFlute);
      await fetchFlutes({ page });
    } catch (err) {
      setError(err.message || "Gagal update Flute");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const removeFlute = async (id) => {
    try {
      setLoading(true);
      await deleteFlute(token, id);
      // if last item on page removed and now page empty, go back one page (if possible)
      await fetchFlutes({ page });
    } catch (err) {
      setError(err.message || "Gagal hapus Flute");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchFlutes();
  }, [token, fetchFlutes]);

  return {
    flutes,
    loading,
    error,
    pagination,
    page,
    limit,
    search,
    fetchFlutes,
    setPage,
    setLimit,
    setSearch,
    addFlute,
    editFlute,
    removeFlute,
  };
};
