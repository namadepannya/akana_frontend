// src/hooks/usePad.js
import { useState, useCallback } from "react";
import {
  getPadsByNomc,
  createPad,
  updatePad,
  deletePad,
} from "../services/padServices";

export const usePad = (token) => {
  const [pads, setPads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPads = useCallback(async (nomc) => {
    if (!token || !nomc) return;
    try {
      setLoading(true);
      setError(null);
      const response = await getPadsByNomc(token, nomc);
      setPads(response.data || []);
    } catch (error) {
      setError(error.message);
      console.error("Error fetching pads:", error);
    } finally {
      setLoading(false);
    }
  }, [token]);

  const addPad = useCallback(async (nomc, padData, onSuccess) => {
    if (!token) return;
    try {
      setError(null);
      const response = await createPad(token, nomc, padData);
      // Refresh data
      await fetchPads(nomc);
      if (onSuccess) onSuccess(response);
      return response;
    } catch (error) {
      setError(error.message);
      console.error("Error adding pad:", error);
      throw error;
    }
  }, [token, fetchPads]);

  const editPad = useCallback(async (idPad, padData, nomc, onSuccess) => {
    if (!token) return;
    try {
      setError(null);
      const response = await updatePad(token, idPad, padData);
      // Refresh data
      await fetchPads(nomc);
      if (onSuccess) onSuccess(response);
      return response;
    } catch (error) {
      setError(error.message);
      console.error("Error updating pad:", error);
      throw error;
    }
  }, [token, fetchPads]);

  const removePad = useCallback(async (idPad, nomc, onSuccess) => {
    if (!token) return;
    try {
      setError(null);
      const response = await deletePad(token, idPad);
      // Refresh data
      await fetchPads(nomc);
      if (onSuccess) onSuccess(response);
      return response;
    } catch (error) {
      setError(error.message);
      console.error("Error deleting pad:", error);
      throw error;
    }
  }, [token, fetchPads]);

  const clearPads = useCallback(() => {
    setPads([]);
    setError(null);
  }, []);

  return {
    pads,
    loading,
    error,
    fetchPads,
    addPad,
    editPad,
    removePad,
    clearPads,
  };
};