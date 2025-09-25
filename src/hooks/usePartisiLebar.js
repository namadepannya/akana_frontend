// src/hooks/usePartisiLebar.js
import { useState, useCallback } from "react";
import {
  getPartisiLebarByNomc,
  createPartisiLebar,
  updatePartisiLebar,
  deletePartisiLebar,
} from "../services/partisiLebarServices";

export const usePartisiLebar = (token) => {
  const [partisiLebar, setPartisiLebar] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPartisiLebar = useCallback(async (nomc) => {
    if (!token || !nomc) return;
    try {
      setLoading(true);
      setError(null);
      const response = await getPartisiLebarByNomc(token, nomc);
      setPartisiLebar(response.data || []);
    } catch (error) {
      setError(error.message);
      console.error("Error fetching partisi lebar:", error);
    } finally {
      setLoading(false);
    }
  }, [token]);

  const addPartisiLebar = useCallback(async (nomc, data, onSuccess) => {
    if (!token) return;
    try {
      setError(null);
      const response = await createPartisiLebar(token, nomc, data);
      // Refresh data
      await fetchPartisiLebar(nomc);
      if (onSuccess) onSuccess(response);
      return response;
    } catch (error) {
      setError(error.message);
      console.error("Error adding partisi lebar:", error);
      throw error;
    }
  }, [token, fetchPartisiLebar]);

  const editPartisiLebar = useCallback(async (id, data, nomc, onSuccess) => {
    if (!token) return;
    try {
      setError(null);
      const response = await updatePartisiLebar(token, id, data);
      // Refresh data
      await fetchPartisiLebar(nomc);
      if (onSuccess) onSuccess(response);
      return response;
    } catch (error) {
      setError(error.message);
      console.error("Error updating partisi lebar:", error);
      throw error;
    }
  }, [token, fetchPartisiLebar]);

  const removePartisiLebar = useCallback(async (id, nomc, onSuccess) => {
    if (!token) return;
    try {
      setError(null);
      const response = await deletePartisiLebar(token, id);
      // Refresh data
      await fetchPartisiLebar(nomc);
      if (onSuccess) onSuccess(response);
      return response;
    } catch (error) {
      setError(error.message);
      console.error("Error deleting partisi lebar:", error);
      throw error;
    }
  }, [token, fetchPartisiLebar]);

  const clearPartisiLebar = useCallback(() => {
    setPartisiLebar([]);
    setError(null);
  }, []);

  return {
    partisiLebar,
    loading,
    error,
    fetchPartisiLebar,
    addPartisiLebar,
    editPartisiLebar,
    removePartisiLebar,
    clearPartisiLebar,
  };
};