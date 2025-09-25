// src/hooks/usePartisiPanjang.js
import { useState, useCallback } from "react";
import {
  getPartisiPanjangByNomc,
  createPartisiPanjang,
  updatePartisiPanjang,
  deletePartisiPanjang,
} from "../services/partisiPanjangServices";

export const usePartisiPanjang = (token) => {
  const [partisiPanjang, setPartisiPanjang] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPartisiPanjang = useCallback(async (nomc) => {
    if (!token || !nomc) return;
    try {
      setLoading(true);
      setError(null);
      const response = await getPartisiPanjangByNomc(token, nomc);
      setPartisiPanjang(response.data || []);
    } catch (error) {
      setError(error.message);
      console.error("Error fetching partisi panjang:", error);
    } finally {
      setLoading(false);
    }
  }, [token]);

  const addPartisiPanjang = useCallback(async (nomc, data, onSuccess) => {
    if (!token) return;
    try {
      setError(null);
      const response = await createPartisiPanjang(token, nomc, data);
      // Refresh data
      await fetchPartisiPanjang(nomc);
      if (onSuccess) onSuccess(response);
      return response;
    } catch (error) {
      setError(error.message);
      console.error("Error adding partisi panjang:", error);
      throw error;
    }
  }, [token, fetchPartisiPanjang]);

  const editPartisiPanjang = useCallback(async (id, data, nomc, onSuccess) => {
    if (!token) return;
    try {
      setError(null);
      const response = await updatePartisiPanjang(token, id, data);
      // Refresh data
      await fetchPartisiPanjang(nomc);
      if (onSuccess) onSuccess(response);
      return response;
    } catch (error) {
      setError(error.message);
      console.error("Error updating partisi panjang:", error);
      throw error;
    }
  }, [token, fetchPartisiPanjang]);

  const removePartisiPanjang = useCallback(async (id, nomc, onSuccess) => {
    if (!token) return;
    try {
      setError(null);
      const response = await deletePartisiPanjang(token, id);
      // Refresh data
      await fetchPartisiPanjang(nomc);
      if (onSuccess) onSuccess(response);
      return response;
    } catch (error) {
      setError(error.message);
      console.error("Error deleting partisi panjang:", error);
      throw error;
    }
  }, [token, fetchPartisiPanjang]);

  const clearPartisiPanjang = useCallback(() => {
    setPartisiPanjang([]);
    setError(null);
  }, []);

  return {
    partisiPanjang,
    loading,
    error,
    fetchPartisiPanjang,
    addPartisiPanjang,
    editPartisiPanjang,
    removePartisiPanjang,
    clearPartisiPanjang,
  };
};